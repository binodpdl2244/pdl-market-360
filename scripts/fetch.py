"""Fetch real prices. Each source fails independently; nothing is invented."""
import csv,io,json,re,os,datetime,urllib.request as U
COUNTRIES={'NP':'nepal','IN':'india','BD':'bangladesh','PK':'pakistan','LK':'sri-lanka'}
NOW=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds')
def get(u):return U.urlopen(U.Request(u,headers={'User-Agent':'PDL-Market-360'}),timeout=90).read()
def wfp(text,cc,url):
    out={}
    for r in csv.DictReader(io.StringIO(text)):
        if r['date'].startswith('#') or r.get('priceflag','actual') not in('actual','aggregate'):continue
        try:v=float(r['price'])
        except ValueError:continue
        if v<=0:continue
        k=(r['commodity'],r['market'],r['pricetype'],r['unit'],r['currency'])
        s=out.setdefault(k,dict(product=k[0],country=cc,market=k[1],type=k[2].lower(),unit=k[3],currency=k[4],source='WFP via HDX',url=url,flag=r.get('priceflag',''),h=[]))
        s['h'].append([r['date'],v])
    for s in out.values():s['h']=sorted(s['h'])[-60:]
    return list(out.values())
def pinksheet(rows,url):
    i=next(n for n,r in enumerate(rows) if re.match(r'\d{4}M\d\d',str(r[0])))
    names,units,data=rows[i-2],rows[i-1],rows[i:]
    out=[]
    for j in range(1,len(names)):
        h=[[str(r[0]).replace('M','-')+'-01',float(r[j])] for r in data[-60:] if isinstance(r[j],(int,float))]
        if names[j] and h:out.append(dict(product=str(names[j]).strip(),country='',market='International',type='benchmark',unit=str(units[j]).strip('() ').replace('$/',''),currency='USD',source='World Bank Pink Sheet',url=url,flag='monthly average',h=h))
    return out
def kalimati(html,day):
    out=[]
    digits=str.maketrans('०१२३४५६७८९','0123456789')
    for tr in re.findall(r'<tr[^>]*>(.*?)</tr>',html,re.S):
        c=[re.sub(r'<[^>]+>','',x).strip() for x in re.findall(r'<td[^>]*>(.*?)</td>',tr,re.S)]
        if len(c)!=5:continue
        m=re.search(r'\d+(\.\d+)?',c[4].translate(digits).replace(',',''))
        if m and float(m[0])>0:out.append(dict(product=c[0],country='NP',market='Kalimati',type='wholesale',unit=c[1],currency='NPR',source='Kalimati Market Board',url='https://kalimatimarket.gov.np/price',flag='average; date is retrieval date',h=[[day,float(m[0])]]))
    return out
def merge(new,old):
    """Keep history, and keep earlier records when a source fails today."""
    key=lambda s:(s['source'],s['country'],s['market'],s['product'],s['unit'],s['type'],s['currency'])
    d={key(s):s for s in old}
    for s in new:
        h=dict(d.get(key(s),{}).get('h',[]));h.update(dict(s['h']))
        d[key(s)]=dict(s,h=[list(x) for x in sorted(h.items())][-90:])
    return list(d.values())
def main():
    series,status=[],{}
    for cc,slug in COUNTRIES.items():
        try:
            page=f'https://data.humdata.org/dataset/wfp-food-prices-for-{slug}'
            d=json.loads(get(f'https://data.humdata.org/api/3/action/package_show?id=wfp-food-prices-for-{slug}'))
            u=next(x['url'] for x in d['result']['resources'] if x['url'].endswith('.csv') and 'qc' not in x['url'].lower())
            a=wfp(get(u).decode('utf-8-sig'),cc,page);assert a;series+=a;status['WFP '+cc]=f'{len(a)} series'
        except Exception as e:status['WFP '+cc]=f'failed: {e!r}'
    try:
        import openpyxl
        html=get('https://www.worldbank.org/en/research/commodity-markets').decode('utf-8','ignore')
        u=re.search(r'https://[^"\']+CMO-Historical-Data-Monthly\.xlsx',html).group(0)
        a=pinksheet(list(openpyxl.load_workbook(io.BytesIO(get(u)),read_only=True,data_only=True)['Monthly Prices'].values),u);assert a;series+=a;status['World Bank']=f'{len(a)} series'
    except Exception as e:status['World Bank']=f'failed: {e!r}'
    if os.environ.get('KALIMATI_ENABLED')=='true':
        try:
            a=kalimati(get('https://kalimatimarket.gov.np/price').decode('utf-8'),NOW[:10]);assert a,'no table rows';series+=a;status['Kalimati']=f'{len(a)} series'
        except Exception as e:status['Kalimati']=f'failed: {e!r}'
    else:status['Kalimati']='off (set KALIMATI_ENABLED=true after permission)'
    try:series=merge(series,json.loads(get(os.environ['SITE_URL']+'data/auto/series.json'))['series'])
    except Exception as e:status['previous data']=f'not loaded: {e!r}'
    if status.get('World Bank','').endswith('series'):series=[s for s in series if not s.get('seed')]
    else:
        try:
            have={(s['source'],s['product'],s['unit']) for s in series}
            series+=[s for s in json.load(open('data/auto/series.json'))['series'] if s.get('seed') and (s['source'],s['product'],s['unit']) not in have]
        except Exception as e:status['packaged data']=f'not loaded: {e!r}'
    print(status)
    os.makedirs('data/auto',exist_ok=True)
    json.dump(dict(retrieved=NOW,status=status,series=series),open('data/auto/series.json','w'),separators=(',',':'))
if __name__=='__main__':main()

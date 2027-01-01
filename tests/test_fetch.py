# synthetic fixtures for parser tests only; not market data
import unittest,sys;sys.path.insert(0,'scripts');import fetch
class T(unittest.TestCase):
    def test_wfp(s):
        a=fetch.wfp("date,market,commodity,unit,priceflag,pricetype,currency,price\n#date,,,,,,,\n2000-01-15,M,X,KG,actual,Retail,NPR,1\n2000-02-15,M,X,KG,actual,Retail,NPR,0\n",'NP','u');s.assertEqual(a[0]['h'],[['2000-01-15',1.0]])
    def test_pink(s):
        a=fetch.pinksheet([('', 'X'),('', '($/mt)'),('2000M01',2)],'u');s.assertEqual((a[0]['unit'],a[0]['h']),('mt',[['2000-01-01',2.0]]))
    def test_kalimati(s):
        a=fetch.kalimati('<tr><td>X</td><td>KG</td><td>रू १</td><td>रू ३</td><td>रू २.५०</td></tr>','2000-01-01');s.assertEqual(a[0]['h'],[['2000-01-01',2.5]])
    def test_merge(s):
        k=dict(source='s',country='c',market='m',product='p',unit='u',type='t',currency='x')
        a=fetch.merge([dict(k,h=[['2000-02-01',2]])],[dict(k,h=[['2000-01-01',1]])]);s.assertEqual(len(a[0]['h']),2);s.assertEqual(fetch.merge([],a),a)
unittest.main()

import json,unittest
class T(unittest.TestCase):
    def test_series(s):
        for x in json.load(open('data/auto/series.json'))['series']:
            s.assertTrue(x['url'].startswith('https://') and x['source'] and x['unit']);s.assertTrue(all(v>0 for _,v in x['h']))
unittest.main()

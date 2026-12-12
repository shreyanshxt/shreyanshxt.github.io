s=open('src.html').read().replace('/*DATA*/',open('data.js').read())
open('../index.html','w').write(s);print('built',len(s))

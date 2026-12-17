import sys, threading, http.server, socketserver, functools, time
from playwright.sync_api import sync_playwright
root='/home/claude/work/art'; page=sys.argv[1]; out=sys.argv[2]; W=int(sys.argv[3]); H=int(sys.argv[4]); dpr=float(sys.argv[5]) if len(sys.argv)>5 else 1
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def end_headers(self):
        self.send_header('Cache-Control','no-store'); super().end_headers()
Q.extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.js':'text/javascript','.mjs':'text/javascript','.woff2':'font/woff2'}
srv=socketserver.ThreadingTCPServer(('127.0.0.1',0),functools.partial(Q,directory=root)); port=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl'])
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=dpr); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append('console:'+m.text) if m.type in('error','warning') else None)
    t=time.time(); pg.goto(f'http://127.0.0.1:{port}/{page}')
    try: pg.wait_for_function('window.__done===1',timeout=150000)
    except Exception as e: errs.append('timeout '+str(e)[:80])
    pg.wait_for_timeout(300)
    omit = len(sys.argv)>6 and sys.argv[6]=='alpha'
    pg.screenshot(path=out, omit_background=omit)
    print('title',pg.title(),'secs',round(time.time()-t,1),'errs',errs[:6]); b.close()

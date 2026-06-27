#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import http.server
import socketserver
import json
import traceback
import get_news

PORT = 8080

class VibeStudioRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Prevent caching of dynamic responses
        if self.path.startswith('/api/'):
            self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
            self.send_header('Pragma', 'no-cache')
            self.send_header('Expires', '0')
        super().end_headers()

    def do_POST(self):
        if self.path == '/api/sync':
            print("🚀 API: Received on-demand sync request...")
            try:
                content_length = int(self.headers.get('Content-Length', 0))
                keyword = "vibe coding"
                if content_length > 0:
                    post_data = self.rfile.read(content_length)
                    body = json.loads(post_data.decode('utf-8'))
                    keyword = body.get('keyword', "vibe coding")
                    
                # Trigger the aggregator logic from get_news.py in-memory
                get_news.main(keyword)
                
                response_data = {
                    "success": True,
                    "message": "Aggregator completed successfully",
                    "timestamp": get_news.datetime.now(get_news.timezone.utc).isoformat()
                }
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps(response_data).encode('utf-8'))
                print("✅ API: On-demand sync request handled successfully.")
            except Exception as e:
                err_msg = f"Failed to sync: {str(e)}"
                print(f"❌ API Error: {err_msg}")
                traceback.print_exc()
                
                response_data = {
                    "success": False,
                    "message": err_msg
                }
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps(response_data).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

    def do_GET(self):
        # Add support for checking API status if needed
        if self.path == '/api/status':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            status_data = {"status": "online", "api": "VibeStudio DevServer/1.0"}
            self.wfile.write(json.dumps(status_data).encode('utf-8'))
        else:
            # Fall back to serving static files
            super().do_GET()

def run_server():
    # Allow port reuse to avoid 'Address already in use' errors on quick restarts
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), VibeStudioRequestHandler) as httpd:
        print(f"==================================================")
        print(f"🖥️  VibeStudio API & Web Server running on port {PORT}")
        print(f"🔗 Open http://localhost:{PORT} in your browser")
        print(f"==================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server...")

if __name__ == "__main__":
    run_server()

#!/usr/bin/env python3
"""
Our Lady of Mercy - Desktop Software Launcher Wrapper
Maintained for Parish Priest Rev. Fr. Oscar
"""
import subprocess
import time
import webbrowser
import os
import sys

def launch():
    print("=========================================================")
    print("  OUR LADY OF MERCY CATHOLIC CHURCH - SOFTWARE LAUNCHER")
    print("  Maintained for Parish Priest Rev. Fr. Oscar")
    print("=========================================================\n")
    
    server_path = os.path.join(os.path.dirname(__file__), "server.js")
    
    print("[1/2] Launching internal church server and SQLite database...")
    try:
        # Start Node server process
        server_process = subprocess.Popen(["node", server_path])
    except Exception as e:
        print(f"Error starting Node server: {e}")
        print("Please ensure Node.js is installed on this computer.")
        sys.exit(1)
        
    time.sleep(2)
    url = "http://localhost:3000"
    print(f"[2/2] Opening native desktop application window at {url}...")
    
    webbrowser.open(url)
    
    print("\nChurch Software running! Press Ctrl+C in this terminal when you want to exit.")
    try:
        server_process.wait()
    except KeyboardInterrupt:
        print("\nShutting down church server...")
        server_process.terminate()

if __name__ == "__main__":
    launch()

**Overview**

* This demo shows a working prototype of the CNC Leveling Dashboard.
* It uses a simulated data stream from a local python WebSocket Server to imitate the real JSON data that will eventually come from the ESP32 microcontroller.



**How does the demo work?**

* The dashboard connects to a local WebSocket server.
* The python server sends JSON packets every second that mimic the future ESP32 sensor data.
* JavaScript uses "const socket = new WebSocket("ws://127.0.0.1:9090");"
* Each incoming JSON packet includes...



&nbsp;	{

&nbsp; 	"timestamp": "...",

&nbsp; 	"distance1": ...,

&nbsp; 	"distance2": ...,

&nbsp; 	"distance3": ...,

&nbsp; 	"distance4": ...

&nbsp;	}



**How does the python server work?**

* server.py creates a WebSocket server on the computer
* The server continuously sends JSON-formatted sensor readings once per second (using random values around 12.0 inches for sensor simulation
* It sends a proper ISO timestamp, and allows the dashboard to behave exactly as it will when connected to real hardware



**How does the website update?**

* Inside script.js, incoming data triggers updateDisplay(data). This updates distance values and the date label.
* A separate function runs a one-second interval live clock in the top left
* The battery labels display placeholder percentages



**How to run the demo**

* In terminal, run server.py ("py server.py" in terminal)
* At this point, you should see... "WebSocket server running at..."
* Right click demo.html and choose "Open with Live Server".
* The sensor data will then update as long as the python server is running.
* Ctrl + C cleanly stops server.py

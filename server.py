# sends out JSON data that looks like the sensor readings
# allows web page to connect (just like it will connect to ESP32 later)
import asyncio
import json
import random
import datetime
import websockets


# This function runs each time a browser connects (asynchronous)

async def send_data(websocket):
    while True:
        # Create a fake sensor reading
        data = {
            "timestamp": datetime.datetime.utcnow().isoformat(),
            "distance1": round(12 + random.random() * 0.1, 3),
            "distance2": round(12 + random.random() * 0.1, 3),
            "distance3": round(12 + random.random() * 0.1, 3),
            "distance4": round(12 + random.random() * 0.1, 3)
        }

        # Convert the Python dictionary to a JSON string
        await websocket.send(json.dumps(data))

        # Wait 1 second before sending the next message
        await asyncio.sleep(1)

# Main function that starts the WebSocket server
async def main():
    async with websockets.serve(send_data, "localhost", 8765):
        print("WebSocket server running at ws://localhost:8765")
        await asyncio.Future()  # Keeps the server running forever

# Run the main function using asyncio's event loop
try:
    asyncio.run(main())
except KeyboardInterrupt:
    print("\n🛑 Server stopped by user.")

🚛 GenAI Transportation Decision Support System

An AI-powered transportation and logistics decision support platform designed to improve supply chain efficiency using intelligent automation, data analysis, and AI-based recommendations.

This system helps logistics operators, drivers, and customers manage transportation tasks efficiently through a web-based interface supported by backend AI services.

📌 Project Overview

Transportation and logistics play a critical role in modern supply chains. However, many transportation systems rely heavily on manual coordination and fragmented data sources.

This project introduces a Generative AI–based decision support system that assists with:

Route management

Driver coordination

Customer bookings

Emergency handling

Reducing empty return trips

Data-driven transportation insights

The platform integrates AI modules with a web interface to streamline logistics operations.

🧠 Key Features
🚚 Driver Interface

View assigned transportation tasks

Receive route information

Handle emergency transport requests

AI-assisted driver decision support

👤 Customer Interface

Book transportation services

Track requests

Emergency transportation request system

🏢 Owner Interface

Manage trucks and drivers

Monitor transportation operations

AI insights for improving efficiency

🔁 Reduce Empty Trips

AI system suggests return loads

Optimizes logistics routes

Reduces transportation cost

🚨 Emergency Transport System

Immediate driver allocation

Emergency resource management

Faster response time

🏗️ Project Architecture

The project consists of two main components:

1️⃣ Frontend

Built using:

HTML

CSS

JavaScript

Provides interfaces for:

Customers

Drivers

Transport owners

Important frontend files:

frontend/

│

├── home.html

├── customer-interface.html

├── Driver-interface.html

├── Owner interface.html

├── Reduce Empty trips.html

├── *.css

└── *.js
2️⃣ Backend

Built using Python backend services.

Handles:

AI decision logic

Data management

transportation processing

Important backend files:

backend/

│

├── app.py

├── ai/

│   ├── customer_booking_ai.py

│   ├── driver_emergency_ai.py

│   ├── owner_ai.py

│   └── reduce_empty_ai.py

│

└── data/
    
    ├── trucks.json
    
    ├── routes.json
    
    ├── emergency_resources.json
    
    └── driver_contacts.json
🧩 Technologies Used
Technology	Purpose
Python	Backend logic
HTML	Web interface
CSS	Styling
JavaScript	Frontend interaction
JSON	Data storage
AI Logic	Transportation decision support

⚙️ Installation & Setup

1️⃣ Clone the Repository
git clone https://github.com/RushikeshGadgerao/GenAI-Transportation-Decision-Support-System.git
2️⃣ Navigate to Project
cd GenAI-Transportation-Decision-Support-System
3️⃣ Install Requirements
pip install -r backend/requirements.txt
4️⃣ Run Backend Server
python backend/app.py
5️⃣ Open Frontend

Open the home.html file in your browser.

📂 Project Structure
GenAI-Transportation-Decision-Support-System

│

├── backend

│   ├── app.py

│   ├── ai

│   ├── data

│   └── requirements.txt

│

├── frontend

│   ├── html pages

│   ├── css files

│   ├── javascript files

│   └── images

│

└── README.md
🚀 Future Improvements

Integration with real-time maps APIs

Advanced AI route optimization

Cloud database integration

Mobile application support

Real-time truck tracking

👨‍💻 Author

Rushikesh Gadgerao

B.Tech Information Technology Student

Project developed as part of an AI-powered logistics decision support system.

⭐ Support

If you find this project useful:

⭐ Star the repository on

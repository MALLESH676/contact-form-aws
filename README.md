📌 Serverless Contact Form using AWS
📖 Project Overview

This project demonstrates a serverless contact form web application built using Amazon Web Services.
Users can submit their details through a web interface, and the system processes the request, stores the data, and sends an email notification in real time.

🚀 Features
Collect user input (Name, Email, Message)
Store data in cloud database
Send email notifications automatically
Fully serverless architecture
Scalable and cost-effective
🏗️ Architecture
User (Browser)
      ↓
Amazon S3 (Frontend Hosting)
      ↓
API Gateway (REST API)
      ↓
AWS Lambda (Backend Processing)
      ↓
DynamoDB (Data Storage) + SES (Email Notification)
🛠️ AWS Services Used
Amazon S3 – Hosting frontend
Amazon API Gateway – API handling
AWS Lambda – Backend logic
Amazon DynamoDB – Data storage
Amazon SES – Email notifications
⚙️ How It Works
User fills contact form
Data sent to API Gateway
Lambda function processes request
Data stored in DynamoDB
Email sent using SES
User receives confirmation
📂 Project Structure
contact-form-aws/
│
├── frontend/
│   └── index.html
│
├── lambda/
│   └── index.mjs
│
├── docs/
│   └── Project_Report.pdf
│
└── README.md
🧪 Sample Request
{
  "name": "Mallesh",
  "email": "example@gmail.com",
  "message": "Hello AWS"
}
📊 Results
Successfully stored user data
Email notifications triggered
Fast and scalable performance
No server management required
🔮 Future Enhancements
Add authentication (Amazon Cognito)
Improve UI using React
Enable file uploads
Move SES to production
Add analytics dashboard
📌 Conclusion

This project demonstrates how AWS serverless services can be integrated to build a real-world scalable application without managing infrastructure. It highlights the power of cloud-native design and event-driven architecture.

👨‍💻 Author

Mallesh Suggala
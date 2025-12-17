# 🚀 DevSkill Inventory - Full-Stack Application

A modern, professional dashboard for developers to track and showcase their technical skill set. This project serves as a demonstration of **Full-Stack development** capabilities using the **.NET 8** and **React** ecosystem.

## 🌟 Key Features
* **Skill Management (CRUD):** Add, view, and delete technical skills with real-time UI updates.
* **Dynamic Visuals:** Visual proficiency bars for each skill (1-100%).
* **Responsive Design:** Fully mobile-responsive layout built with Tailwind CSS.
* **API Integration:** Seamless communication between a React frontend and a RESTful .NET API.

## 💻 Tech Stack
* **Frontend:** React.js (Vite), Tailwind CSS v4, Axios, Lucide Icons.
* **Backend:** ASP.NET Core 8 Web API, C#.
* **Data:** Entity Framework Core (In-Memory Database for fast demoing).
* **Architecture:** Clean Architecture principles with separated Models, Controllers, and Data layers.

## 🏗️ Architecture Overview
This project follows a **Separation of Concerns** approach:
* **Presentation Layer:** React components for a sleek user experience.
* **API Layer:** .NET Controllers handling HTTP requests and business logic.
* **Infrastructure:** EF Core managing data persistence.

## 🚀 Getting Started

### Prerequisites
* [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
* [Node.js](https://nodejs.org/) (v18 or higher)

### 1. Backend Setup
```bash
cd SkillInventory.API
dotnet run

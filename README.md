# Task Manager Backend

Bu proje, Node.js ve Express kullanılarak geliştirilmiş basit bir Task (Görev) Yönetim Backend API’sidir.  
Amaç, backend tarafında REST API ve CRUD (Create, Read, Update, Delete) mantığını öğrenmektir.

## Kullanılan Teknolojiler
- Node.js
- Express.js
- Postman

## Çalıştırma
npm install
node src/server.js

Server varsayılan olarak **4000 portunda** çalışır.

## Endpoint’ler
- GET /health → Server kontrolü
- GET /tasks → Task listeleme
- POST /tasks → Task ekleme
- PUT /tasks/:id → Task güncelleme
- DELETE /tasks/:id → Task silme

Veriler geçici olarak **memory (RAM)** içinde tutulmaktadır.  
Tüm endpoint’ler Postman ile test edilmiştir.

## Amaç
Backend geliştirme temellerini öğrenmek ve basit bir REST API oluşturmak.

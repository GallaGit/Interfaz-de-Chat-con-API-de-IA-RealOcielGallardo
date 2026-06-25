# PRD: Synthetix AI Assistant

## 1. Project Overview

**Synthetix** is a high-performance AI chat application for mobile, designed for power users who require precise control over their model interactions and token economy.

The application emphasizes a **glassmorphism** aesthetic with a high-tech, dark-mode interface.

---

## 2. Target Audience

### Developers & Engineers

Users who need mobile access to LLMs for:

* Debugging
* Logic planning
* Technical assistance on the go

### AI Enthusiasts

Users who:

* Track token efficiency
* Monitor usage costs
* Experiment with different AI models

### Professionals

Users seeking:

* A specialized AI experience
* Greater transparency and analytics
* A high-fidelity alternative to generic chat interfaces

---

## 3. Core Features

### 3.1 AI Chat Interface

#### Message Bubbles

* Distinct styling for user and assistant messages.
* Clear visual separation between roles.

#### Code Highlighting

* Rich syntax highlighting.
* Support for multiple programming languages.

#### Real-time Token Tracker

* Integrated mini-dashboard in the header.
* Displays current session token usage.

#### Multi-modal Input

* Text input support.
* File and attachment support.

---

### 3.2 Chat History Management

#### Chronological Sorting

Conversations organized by:

* Today
* Yesterday
* Last 7 Days

#### Full-text Search

* Search previous conversations by keywords.
* Fast filtering of chat history.

#### Quick Actions

Floating Action Button (FAB) for:

* Creating new chats
* Accessing conversation details

---

### 3.3 Token Usage Analytics

#### Consumption Visualization

Token breakdown:

* Prompt Tokens
* Completion Tokens
* Total Tokens

#### Cost Estimation

* Real-time cost calculation.
* Dollar-value conversion based on token consumption.

#### Usage Thresholds

Visual indicators for:

* Daily usage limits
* Pro Plan status

#### Model Status

Displays:

* Active model (e.g., GPT-4 Omni)
* Availability and stability indicators

---

## 4. Visual Identity (Synthetix Design System)

### Color Palette

| Element         | Color               |
| --------------- | ------------------- |
| Primary Surface | #051424             |
| Accent Color    | #00E5FF             |
| Text            | High Contrast White |

### Typography

**Geist**

* Modern sans-serif font
* Optimized for readability

### Design Tokens

* Border Radius: 8px
* Glassmorphism effects
* High-contrast text
* Dark-mode first design

---

## 5. Information Architecture

### Home

* Active chat session
* Primary interaction screen

### History

* Previous conversations
* Search and filtering

### Analytics

* Token consumption dashboard
* Cost monitoring

### Profile

* User settings
* Subscription and plan management

---

## 6. Technical Constraints

### Device Support

* Mobile-first responsive design

### Performance

* Low-latency message rendering
* Smooth chat experience

### Scalability

* Architecture prepared for multiple LLM providers
* Future model integrations supported

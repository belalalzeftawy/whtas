# بوت البولبول 🐧

## Overview

بوت البولبول is a complete Arabic WhatsApp bot built with Node.js that provides comprehensive functionality including media downloading, entertainment features, religious content, group management, and administrative tools. The bot is designed to serve Arabic-speaking users with features like YouTube video downloads, image searches, jokes, prayers, and automated group welcome messages. It uses WhatsApp Web API through the whatsapp-web.js library to interact with WhatsApp services.

## Recent Changes (September 8, 2025)

- **Complete project setup**: Created full WhatsApp bot project structure
- **Core files implemented**: bot.js (main), commands.js (command handler), config.js (settings)
- **Rich command system**: 20+ Arabic commands including media downloads, entertainment, utilities, games
- **Games section added**: Rock-paper-scissors, luck test, number guessing, question answering, coin flip, tic-tac-toe
- **Advanced Tic-Tac-Toe**: Two game modes (vs bot, vs player), reply-based gameplay, emoji-only board design
- **Group moderation system**: Profanity filter with warning system (5 warnings = kick)
- **Session management**: Persistent authentication with LocalAuth and QR code setup
- **Workflow configuration**: Automated deployment with npm start workflow
- **Documentation**: Comprehensive Arabic README with setup and usage instructions
- **Dependencies**: All required packages installed (whatsapp-web.js, qrcode-terminal, axios, ytdl-core, youtube-search-api)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Core Architecture
- **Runtime**: Node.js application with JavaScript
- **WhatsApp Integration**: whatsapp-web.js library for WhatsApp Web API access
- **Authentication**: LocalAuth strategy with persistent session storage in `./session` directory
- **Configuration Management**: Centralized config system with bot info, session settings, and message templates
- **Command Processing**: Modular command system with prefix-based command recognition (using "." prefix)

### Application Structure
- **Entry Point**: `bot.js` - Main application file handling WhatsApp client initialization and event management
- **Configuration**: `config.js` - Centralized configuration including bot metadata, Puppeteer options, and system messages
- **Command System**: `commands.js` (referenced but not provided) - Modular command handler for various bot functionalities
- **Session Management**: Persistent authentication using LocalAuth with custom client ID "bot-albalabl"

### Bot Capabilities
- **Media Commands**: YouTube video downloads, image searches, YouTube search functionality
- **Utility Commands**: Current time/date display, bot information, ping/speed tests
- **Entertainment**: Random jokes and inspirational quotes
- **Religious Content**: Random prayers and Islamic content
- **Group Management**: Mention all members, automated welcome messages
- **Administrative**: Help system, bot status, and comprehensive command listing

### Browser Automation
- **Puppeteer Configuration**: Headless Chrome browser with comprehensive security and performance flags
- **Sandbox Disabled**: Running with --no-sandbox for containerized environments
- **Resource Optimization**: Single process mode with GPU acceleration disabled for stability
- **Chrome Path**: Hardcoded Chromium executable path for Nix environment compatibility

### Error Handling & User Experience
- **QR Code Display**: Terminal-based QR code generation for initial setup
- **Connection States**: Comprehensive event handling for authentication success/failure
- **User Feedback**: Arabic language system messages for various bot states
- **Command Validation**: Unknown command handling with help system integration

## External Dependencies

### Core Dependencies
- **whatsapp-web.js**: Primary WhatsApp Web API integration library
- **qrcode-terminal**: Terminal QR code display for initial authentication
- **axios**: HTTP client for external API calls and web requests

### Media & Content Dependencies
- **ytdl-core**: YouTube video downloading functionality
- **youtube-search-api**: YouTube search capabilities for content discovery

### Development & Runtime
- **Node.js**: Runtime environment (version 16+ required)
- **Puppeteer**: Browser automation (bundled with whatsapp-web.js)
- **Chromium**: Browser engine for WhatsApp Web interface automation

### Potential External Services
- **YouTube API**: Video content access and downloading
- **Image Search Services**: Web image search functionality
- **Islamic Content APIs**: Religious content and prayer services (implementation details not specified in current codebase)
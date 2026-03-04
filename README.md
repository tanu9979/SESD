# Nexus CLI

A powerful, production-ready CLI tool built with **Node.js**, **TypeScript**, and **Object-Oriented Programming** principles. Features 12 commands including integrations with GitHub, Weather, and Quote APIs.

## 🚀 Features

- **12 Custom Commands** with flags and options
- **3 API Integrations** (GitHub, Weather, Quotes)
- **OOP Architecture** with classes, inheritance, and encapsulation
- **Colored Terminal Output** using Chalk
- **Loading Spinners** for async operations
- **Input Validation** and error handling
- **TypeScript** for type safety
- **Modular Design** for easy extensibility

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🔧 Installation

### Clone the repository
```bash
git clone https://github.com/tanu9979/SESD.git
cd SESD
```

### Install dependencies
```bash
npm install
```

### Build the project
```bash
npm run build
```

### Link globally (optional)
```bash
npm link
```

## 🎯 Usage

After building, you can run commands using:

```bash
npm start -- <command> [options]
```

Or if linked globally:

```bash
nexus <command> [options]
```

## 📚 Available Commands

### 1. **Greet Command**
Greet a user by name with optional formal mode.

```bash
nexus greet John
nexus greet John --formal
```

### 2. **Time Command**
Display current date and time.

```bash
nexus time
nexus time --utc
```

### 3. **Random Command**
Generate random numbers within a range.

```bash
nexus random
nexus random --min 1 --max 1000
```

### 4. **Calculator Command**
Perform basic arithmetic operations.

```bash
nexus calc add 5 10
nexus calc sub 20 8
nexus calc mul 4 7
nexus calc div 100 5
```

### 5. **File Info Command**
Display detailed file information.

```bash
nexus fileinfo package.json
nexus fileinfo ./src/index.ts
```

### 6. **GitHub Command** 🌐
Fetch GitHub user information via API.

```bash
nexus github tanu9979
nexus github octocat --repos
```

**Features:**
- User profile information
- Follower/following counts
- Recent repositories with stars

### 7. **Weather Command** 🌤️
Get weather information for any city.

```bash
nexus weather London
nexus weather Tokyo --detailed
```

**Features:**
- Current temperature
- Weather conditions
- Humidity and wind speed

### 8. **Quote Command** 💬
Fetch random inspirational quotes.

```bash
nexus quote
nexus quote --tag wisdom
nexus quote --tag success
```

### 9. **UUID Command**
Generate UUIDs.

```bash
nexus uuid
nexus uuid --count 5
```

### 10. **Base64 Command**
Encode or decode base64 strings.

```bash
nexus base64 encode "Hello World"
nexus base64 decode "SGVsbG8gV29ybGQ="
```

### 11. **System Info Command**
Display system information.

```bash
nexus sysinfo
```

### 12. **Hash Command**
Generate cryptographic hashes.

```bash
nexus hash md5 "password"
nexus hash sha256 "secret"
nexus hash sha512 "data"
```

## 🏗️ Project Structure

```
SESD/
├── src/
│   ├── commands/          # Command implementations
│   │   ├── GreetCommand.ts
│   │   ├── TimeCommand.ts
│   │   ├── RandomCommand.ts
│   │   ├── CalcCommand.ts
│   │   ├── FileInfoCommand.ts
│   │   ├── GitHubCommand.ts
│   │   ├── WeatherCommand.ts
│   │   ├── QuoteCommand.ts
│   │   ├── UuidCommand.ts
│   │   ├── Base64Command.ts
│   │   ├── SysInfoCommand.ts
│   │   └── HashCommand.ts
│   ├── services/          # API service classes
│   │   ├── GitHubService.ts
│   │   ├── WeatherService.ts
│   │   └── QuoteService.ts
│   ├── models/            # Base classes and models
│   │   └── Command.ts
│   ├── utils/             # Helper utilities
│   │   └── helpers.ts
│   ├── cli.ts             # Main CLI application
│   └── index.ts           # Entry point
├── dist/                  # Compiled JavaScript
├── package.json
├── tsconfig.json
└── README.md
```

## 🎨 OOP Design Principles

### 1. **Abstraction**
- Abstract `Command` base class defines the contract for all commands

### 2. **Encapsulation**
- Each command encapsulates its own logic
- Services handle API interactions separately

### 3. **Inheritance**
- All commands extend the base `Command` class
- Shared functionality inherited from parent

### 4. **Separation of Concerns**
- Commands handle CLI logic
- Services handle API calls
- Utils handle formatting and validation

## 🔌 API Integrations

### GitHub API
- **Endpoint:** `https://api.github.com`
- **Features:** User profiles, repositories
- **No API key required**

### Weather API
- **Endpoint:** `https://wttr.in`
- **Features:** Current weather, forecasts
- **No API key required**

### Quote API
- **Endpoint:** `https://api.quotable.io`
- **Features:** Random quotes, filtered by tags
- **No API key required**

## 🛠️ Development

### Run in development mode
```bash
npm run dev -- <command>
```

### Watch mode
```bash
npm run watch
```

### Build
```bash
npm run build
```

## 📦 Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Commander.js** - CLI framework
- **Chalk** - Terminal styling
- **Axios** - HTTP client
- **Ora** - Loading spinners
- **Node.js** - Runtime environment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Author

Built with ❤️ using TypeScript and OOP principles

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ Object-Oriented Programming in TypeScript
- ✅ CLI development with Commander.js
- ✅ API integration and async/await
- ✅ Error handling and validation
- ✅ Modular architecture
- ✅ TypeScript configuration and compilation
- ✅ npm package development

## 📸 Example Output

```
$ nexus github octocat --repos

✔ Data fetched successfully

GitHub Profile: octocat
==================
Name: The Octocat
Bio: GitHub mascot
Public Repos: 8
Followers: 4000
Following: 9
Profile: https://github.com/octocat

Recent Repositories:
1. Hello-World ⭐ 1500
2. Spoon-Knife ⭐ 11000
```

---

**Happy Coding! 🚀**

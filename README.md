# Country Name Generator

**A small Angular app that shows a random country name, picked from a list of 194 countries, each time you press Generate.**

![Angular](https://img.shields.io/badge/Angular_12-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

**[Live demo](https://randomcountryname.netlify.app/)**

## Features

- One-click random country name
- Country list kept in its own module (`src/utils/countries.ts`)

## Getting started

Angular 12 builds best on Node 14 or 16.

```bash
git clone https://github.com/koolgokul22/CountryNameGenerator.git
cd CountryNameGenerator
npm install
npm start                       # http://localhost:4200
```

## Project structure

```
src/app/app.component.ts    random pick
src/app/app.component.html  button and result
src/utils/countries.ts      country list
```

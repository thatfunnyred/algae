# Algae
It is a small website that I made to visualise algorithms as they take steps, and each step to be evaluated and explained. it is made in a cartoonish and crayon style, to impose teenagers to try and learn new algorithms while having fun.

## Description
It is a basic visualizer for sorting algorithms, path finding algorithms, and other algorithms. It helps visualize the algorithm along with the reason to why did it make that step to sort the array. In future I am also thinking to add an AI interface to answer questions to why and how to solve a algorithm, further more, I am thinking to include games on sorting algorithms as an exercise and test how much the user knows.

## Screenshots
![Screenshot of the app](show-case.png)

## Features
- Algorithm Visualization
- Playback controls
- Custom Inputs

## Algorithms
*Includes many algorithms to play around with.*

    ### Sorting Algorithms
    - [x] Bubble Sort
    - [x] Selection Sort
    - [x] Insertion Sort
    - [x] Bogo Sort
    - [x] Quick Sort
    - [ ] Merge Sort
    - [x] Custom Sorting Algorithm

    ### Pathfinding Algorithms
    - Coming soon

## Usage of Custom Algorithms
Write a functon with identifier "generateSort" with params unsorted array of type number[] ([1,4,3,2]). Return an array containing element of type number[] as steps ([[2,3,1], [2,1,3], [1,2,3]])

```
function generateSort(unsortedArray) {
    let steps = []; // stores all the individual steps taken by the algorithm.
    steps.push([...unsortedArray]); // pushing the initial array for the first step.

    // run your sorting code and push the updated array to steps with every step taken

    return steps;
}
```

## Tech Stack
- React
- Typescript
- Css
- Vite

## Structure
```
algae/
│
├── public/
│
├── src/
│   │
│   ├── components/         
│   │
│   ├── pages/
│   │   └── HomePage.tsx    # Main application page
│   │
│   ├── script/
│   │   ├── algorithms.ts  # Algorithm implementations
│   │   └── data.ts        # Data and random array 
│   │   └── utils.ts        # utility functions
│   │
│   ├── styles/
│   │   └── home-styles.css  # Styling for the main page
│   │   └── logo-style.css  # Styling for the app logo
│   │
│   ├── styles/
│   │   └── visuals/
│   │       └── fonts/
│   │           └── fonts.css #styling for fonts
│   │
│   ├── App.tsx
│   └── main.tsx
│   └── index.css
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Installation

```bash
git clone https://github.com/thatfunnyred/algae.git
cd algae
npm install
npm run dev
```

## License
This project is licensed under the Apache License 2.0.
You are free to use, modify, and distribute this project under the terms and conditions of the license.
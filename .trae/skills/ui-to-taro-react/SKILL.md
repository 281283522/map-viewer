---
name: "ui-to-taro-react"
description: "Generates Taro React components from UI design images. Invoke when user provides UI designs and needs them converted to Taro React code with CSS Modules and Less support."
---

# UI to Taro React Converter

This skill converts UI design images into functional Taro React components with proper CSS Modules setup.

## Features

- **Supports Taro + React** (no TypeScript)
- **CSS Modules enabled** with Less files
- **CamelCase class names** in Less files
- **Proper file naming**: index.module.less for styles
- **Functional components only** (no class components)
- **Styles import**: Uses styles. for class name references

## Usage Guidelines

### Input Requirements
1. Provide clear UI design images
2. Specify any component-specific requirements
3. Indicate layout structure and responsive needs

### Output Structure

For each component, the skill will generate:

```
component-name/
├── index.jsx          # Functional component
└── index.module.less  # CSS Modules with camelCase classes
```


### Example Output

**index.jsx:**

```jsx
import React from 'react';
import styles from './index.module.less';

const ComponentName = () => {
  return (
    <view className={styles.container}>
      <text className={styles.title}>Hello World</text>
      <button className={styles.button}>Click Me</button>
    </view>
  );
};

export default ComponentName;
```

**index.module.less:**

```less
.container {
  padding: 20px;
  background-color: #f5f5f5;
}

.title {
  font-size: 24px;
  color: #333;
}

.button {
  padding: 10px 20px;
  background-color: #007aff;
  color: white;
  border-radius: 4px;
}
```

## How It Works

1. Analyzes UI design images
2. Identifies component structure and layout
3. Generates functional React components
4. Creates corresponding Less files with CSS Modules
5. Ensures proper class name usage and file structure

## Best Practices

- Provide high-quality UI designs for better accuracy
- Specify any custom styling requirements clearly
- Indicate if components need to be responsive
- Mention any Taro-specific features needed

This skill helps streamline the process of converting UI designs into production-ready Taro React components with proper CSS Modules setup.
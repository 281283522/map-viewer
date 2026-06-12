import React, { useState, useEffect } from "react";
import styles from "./Test.module.scss";

function TestPage() {
  const list = new Array(100).fill(0).map((_, index) => ({
    id: index,
    name: `item:${index}`,
  }));
  return <div className={styles.testPage}>
    {list.map(item => (
      <div key={item.id}>{item.name}</div>
    ))}
  </div>;
}

export default TestPage;

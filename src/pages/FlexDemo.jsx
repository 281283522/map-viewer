// src/pages/FlexDemo.jsx
import { useState } from "react";

function FlexDemo() {
  // 容器属性状态
  const [flexDirection, setFlexDirection] = useState("row");
  const [flexWrap, setFlexWrap] = useState("nowrap");
  const [justifyContent, setJustifyContent] = useState("flex-start");
  const [alignItems, setAlignItems] = useState("stretch");
  const [alignContent, setAlignContent] = useState("stretch");

  // 项目属性状态
  const [order1, setOrder1] = useState(0);
  const [order2, setOrder2] = useState(0);
  const [order3, setOrder3] = useState(0);
  const [flexGrow1, setFlexGrow1] = useState(0);
  const [flexGrow2, setFlexGrow2] = useState(0);
  const [flexGrow3, setFlexGrow3] = useState(0);
  const [flexShrink1, setFlexShrink1] = useState(1);
  const [flexShrink2, setFlexShrink2] = useState(1);
  const [flexShrink3, setFlexShrink3] = useState(1);
  const [flexBasis1, setFlexBasis1] = useState("auto");
  const [flexBasis2, setFlexBasis2] = useState("auto");
  const [flexBasis3, setFlexBasis3] = useState("auto");
  const [alignSelf1, setAlignSelf1] = useState("auto");
  const [alignSelf2, setAlignSelf2] = useState("auto");
  const [alignSelf3, setAlignSelf3] = useState("auto");

  return (
    <div className="flex-demo-container">
      <h1>Flex布局全面演示</h1>
      
      {/* 容器属性设置 */}
      <div className="section">
        <h2>一、Flex容器属性</h2>
        
        <div className="property-group">
          <h3>1. flex-direction - 主轴方向</h3>
          <div className="control-group">
            <button 
              className={flexDirection === "row" ? "active" : ""}
              onClick={() => setFlexDirection("row")}
            >
              row (默认)
            </button>
            <button 
              className={flexDirection === "row-reverse" ? "active" : ""}
              onClick={() => setFlexDirection("row-reverse")}
            >
              row-reverse
            </button>
            <button 
              className={flexDirection === "column" ? "active" : ""}
              onClick={() => setFlexDirection("column")}
            >
              column
            </button>
            <button 
              className={flexDirection === "column-reverse" ? "active" : ""}
              onClick={() => setFlexDirection("column-reverse")}
            >
              column-reverse
            </button>
          </div>
          <p>定义Flex容器的主轴方向，决定了项目的排列方向。</p>
        </div>

        <div className="property-group">
          <h3>2. flex-wrap - 换行方式</h3>
          <div className="control-group">
            <button 
              className={flexWrap === "nowrap" ? "active" : ""}
              onClick={() => setFlexWrap("nowrap")}
            >
              nowrap (默认)
            </button>
            <button 
              className={flexWrap === "wrap" ? "active" : ""}
              onClick={() => setFlexWrap("wrap")}
            >
              wrap
            </button>
            <button 
              className={flexWrap === "wrap-reverse" ? "active" : ""}
              onClick={() => setFlexWrap("wrap-reverse")}
            >
              wrap-reverse
            </button>
          </div>
          <p>定义当项目超出容器宽度时是否换行，以及换行的方向。</p>
        </div>

        <div className="property-group">
          <h3>3. justify-content - 主轴对齐方式</h3>
          <div className="control-group">
            <button 
              className={justifyContent === "flex-start" ? "active" : ""}
              onClick={() => setJustifyContent("flex-start")}
            >
              flex-start (默认)
            </button>
            <button 
              className={justifyContent === "flex-end" ? "active" : ""}
              onClick={() => setJustifyContent("flex-end")}
            >
              flex-end
            </button>
            <button 
              className={justifyContent === "center" ? "active" : ""}
              onClick={() => setJustifyContent("center")}
            >
              center
            </button>
            <button 
              className={justifyContent === "space-between" ? "active" : ""}
              onClick={() => setJustifyContent("space-between")}
            >
              space-between
            </button>
            <button 
              className={justifyContent === "space-around" ? "active" : ""}
              onClick={() => setJustifyContent("space-around")}
            >
              space-around
            </button>
            <button 
              className={justifyContent === "space-evenly" ? "active" : ""}
              onClick={() => setJustifyContent("space-evenly")}
            >
              space-evenly
            </button>
          </div>
          <p
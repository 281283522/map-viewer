// src/pages/GridDemo.jsx
import { useState } from "react";

function GridDemo() {
  // 容器属性状态
  const [gridTemplateColumns, setGridTemplateColumns] =
    useState("repeat(3, 1fr)");
  const [gridTemplateRows, setGridTemplateRows] = useState("repeat(2, 100px)");
  const [gridGap, setGridGap] = useState("10px");
  const [justifyContent, setJustifyContent] = useState("stretch");
  const [alignContent, setAlignContent] = useState("stretch");
  const [justifyItems, setJustifyItems] = useState("stretch");
  const [alignItems, setAlignItems] = useState("stretch");
  const [gridAutoColumns, setGridAutoColumns] = useState("auto");
  const [gridAutoRows, setGridAutoRows] = useState("auto");
  const [gridAutoFlow, setGridAutoFlow] = useState("row");

  // 项目属性状态
  const [gridColumn1, setGridColumn1] = useState("1 / 2");
  const [gridRow1, setGridRow1] = useState("1 / 2");
  const [gridColumn2, setGridColumn2] = useState("2 / 3");
  const [gridRow2, setGridRow2] = useState("1 / 2");
  const [gridColumn3, setGridColumn3] = useState("3 / 4");
  const [gridRow3, setGridRow3] = useState("1 / 2");
  const [gridColumn4, setGridColumn4] = useState("1 / 2");
  const [gridRow4, setGridRow4] = useState("2 / 3");
  const [gridColumn5, setGridColumn5] = useState("2 / 4");
  const [gridRow5, setGridRow5] = useState("2 / 3");
  const [justifySelf1, setJustifySelf1] = useState("stretch");
  const [alignSelf1, setAlignSelf1] = useState("stretch");
  const [justifySelf2, setJustifySelf2] = useState("stretch");
  const [alignSelf2, setAlignSelf2] = useState("stretch");
  const [justifySelf3, setJustifySelf3] = useState("stretch");
  const [alignSelf3, setAlignSelf3] = useState("stretch");
  const [justifySelf4, setJustifySelf4] = useState("stretch");
  const [alignSelf4, setAlignSelf4] = useState("stretch");
  const [justifySelf5, setJustifySelf5] = useState("stretch");
  const [alignSelf5, setAlignSelf5] = useState("stretch");

  return (
    <div className="grid-demo-container">
      <h1>Grid布局全面演示</h1>

      <div className="main-content">
        {/* 左侧参数控制面板 */}
        <div className="control-panel">
          {/* 容器属性设置 */}
          <div className="section">
            <h2>一、Grid容器属性</h2>

            <div className="property-group">
              <h3>1. grid-template-columns - 列模板</h3>
              <div className="control-group">
                <input
                  type="text"
                  value={gridTemplateColumns}
                  onChange={(e) => setGridTemplateColumns(e.target.value)}
                  style={{ width: "100%" }}
                />
              </div>
              <p>定义网格的列数和每列的宽度。</p>
              <p>
                示例：repeat(3, 1fr)、100px 1fr 200px、auto-fit、minmax(100px,
                1fr)
              </p>
            </div>

            <div className="property-group">
              <h3>2. grid-template-rows - 行模板</h3>
              <div className="control-group">
                <input
                  type="text"
                  value={gridTemplateRows}
                  onChange={(e) => setGridTemplateRows(e.target.value)}
                  style={{ width: "100%" }}
                />
              </div>
              <p>定义网格的行数和每行的高度。</p>
              <p>示例：repeat(2, 100px)、50px 1fr、auto</p>
            </div>

            <div className="property-group">
              <h3>3. grid-gap - 网格间距</h3>
              <div className="control-group">
                <input
                  type="text"
                  value={gridGap}
                  onChange={(e) => setGridGap(e.target.value)}
                  style={{ width: "100%" }}
                />
              </div>
              <p>定义网格项目之间的间距。</p>
              <p>示例：10px、10px 20px（行间距 列间距）</p>
            </div>

            <div className="property-group">
              <h3>4. justify-content - 主轴对齐</h3>
              <div className="control-group">
                <button
                  className={justifyContent === "stretch" ? "active" : ""}
                  onClick={() => setJustifyContent("stretch")}
                >
                  stretch
                </button>
                <button
                  className={justifyContent === "flex-start" ? "active" : ""}
                  onClick={() => setJustifyContent("flex-start")}
                >
                  flex-start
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
              </div>
              <p>定义网格容器在主轴上的对齐方式。</p>
            </div>

            <div className="property-group">
              <h3>5. align-content - 交叉轴对齐</h3>
              <div className="control-group">
                <button
                  className={alignContent === "stretch" ? "active" : ""}
                  onClick={() => setAlignContent("stretch")}
                >
                  stretch
                </button>
                <button
                  className={alignContent === "flex-start" ? "active" : ""}
                  onClick={() => setAlignContent("flex-start")}
                >
                  flex-start
                </button>
                <button
                  className={alignContent === "flex-end" ? "active" : ""}
                  onClick={() => setAlignContent("flex-end")}
                >
                  flex-end
                </button>
                <button
                  className={alignContent === "center" ? "active" : ""}
                  onClick={() => setAlignContent("center")}
                >
                  center
                </button>
                <button
                  className={alignContent === "space-between" ? "active" : ""}
                  onClick={() => setAlignContent("space-between")}
                >
                  space-between
                </button>
                <button
                  className={alignContent === "space-around" ? "active" : ""}
                  onClick={() => setAlignContent("space-around")}
                >
                  space-around
                </button>
              </div>
              <p>定义网格容器在交叉轴上的对齐方式。</p>
            </div>

            <div className="property-group">
              <h3>6. justify-items - 项目主轴对齐</h3>
              <div className="control-group">
                <button
                  className={justifyItems === "stretch" ? "active" : ""}
                  onClick={() => setJustifyItems("stretch")}
                >
                  stretch
                </button>
                <button
                  className={justifyItems === "flex-start" ? "active" : ""}
                  onClick={() => setJustifyItems("flex-start")}
                >
                  flex-start
                </button>
                <button
                  className={justifyItems === "flex-end" ? "active" : ""}
                  onClick={() => setJustifyItems("flex-end")}
                >
                  flex-end
                </button>
                <button
                  className={justifyItems === "center" ? "active" : ""}
                  onClick={() => setJustifyItems("center")}
                >
                  center
                </button>
              </div>
              <p>定义网格项目在单元格内主轴上的对齐方式。</p>
            </div>

            <div className="property-group">
              <h3>7. align-items - 项目交叉轴对齐</h3>
              <div className="control-group">
                <button
                  className={alignItems === "stretch" ? "active" : ""}
                  onClick={() => setAlignItems("stretch")}
                >
                  stretch
                </button>
                <button
                  className={alignItems === "flex-start" ? "active" : ""}
                  onClick={() => setAlignItems("flex-start")}
                >
                  flex-start
                </button>
                <button
                  className={alignItems === "flex-end" ? "active" : ""}
                  onClick={() => setAlignItems("flex-end")}
                >
                  flex-end
                </button>
                <button
                  className={alignItems === "center" ? "active" : ""}
                  onClick={() => setAlignItems("center")}
                >
                  center
                </button>
              </div>
              <p>定义网格项目在单元格内交叉轴上的对齐方式。</p>
            </div>

            <div className="property-group">
              <h3>8. grid-auto-columns - 自动列大小</h3>
              <div className="control-group">
                <input
                  type="text"
                  value={gridAutoColumns}
                  onChange={(e) => setGridAutoColumns(e.target.value)}
                  style={{ width: "100%" }}
                />
              </div>
              <p>定义自动生成的列的大小。</p>
              <p>示例：auto、100px、1fr</p>
            </div>

            <div className="property-group">
              <h3>9. grid-auto-rows - 自动行大小</h3>
              <div className="control-group">
                <input
                  type="text"
                  value={gridAutoRows}
                  onChange={(e) => setGridAutoRows(e.target.value)}
                  style={{ width: "100%" }}
                />
              </div>
              <p>定义自动生成的行的大小。</p>
              <p>示例：auto、100px、1fr</p>
            </div>

            <div className="property-group">
              <h3>10. grid-auto-flow - 自动流方向</h3>
              <div className="control-group">
                <button
                  className={gridAutoFlow === "row" ? "active" : ""}
                  onClick={() => setGridAutoFlow("row")}
                >
                  row
                </button>
                <button
                  className={gridAutoFlow === "column" ? "active" : ""}
                  onClick={() => setGridAutoFlow("column")}
                >
                  column
                </button>
                <button
                  className={gridAutoFlow === "row dense" ? "active" : ""}
                  onClick={() => setGridAutoFlow("row dense")}
                >
                  row dense
                </button>
                <button
                  className={gridAutoFlow === "column dense" ? "active" : ""}
                  onClick={() => setGridAutoFlow("column dense")}
                >
                  column dense
                </button>
              </div>
              <p>定义自动放置项目的方向。</p>
            </div>
          </div>

          {/* 项目属性设置 */}
          <div className="section">
            <h2>二、Grid项目属性</h2>

            <div className="property-group">
              <h3>1. grid-column - 项目列位置</h3>
              <div className="control-group">
                <div className="item-control">
                  <label>项目1: </label>
                  <input
                    type="text"
                    value={gridColumn1}
                    onChange={(e) => setGridColumn1(e.target.value)}
                  />
                </div>
                <div className="item-control">
                  <label>项目2: </label>
                  <input
                    type="text"
                    value={gridColumn2}
                    onChange={(e) => setGridColumn2(e.target.value)}
                  />
                </div>
                <div className="item-control">
                  <label>项目3: </label>
                  <input
                    type="text"
                    value={gridColumn3}
                    onChange={(e) => setGridColumn3(e.target.value)}
                  />
                </div>
                <div className="item-control">
                  <label>项目4: </label>
                  <input
                    type="text"
                    value={gridColumn4}
                    onChange={(e) => setGridColumn4(e.target.value)}
                  />
                </div>
                <div className="item-control">
                  <label>项目5: </label>
                  <input
                    type="text"
                    value={gridColumn5}
                    onChange={(e) => setGridColumn5(e.target.value)}
                  />
                </div>
              </div>
              <p>定义项目在列方向上的起始和结束位置。</p>
              <p>示例：1 / 2、1 / span 2、auto</p>
            </div>

            <div className="property-group">
              <h3>2. grid-row - 项目行位置</h3>
              <div className="control-group">
                <div className="item-control">
                  <label>项目1: </label>
                  <input
                    type="text"
                    value={gridRow1}
                    onChange={(e) => setGridRow1(e.target.value)}
                  />
                </div>
                <div className="item-control">
                  <label>项目2: </label>
                  <input
                    type="text"
                    value={gridRow2}
                    onChange={(e) => setGridRow2(e.target.value)}
                  />
                </div>
                <div className="item-control">
                  <label>项目3: </label>
                  <input
                    type="text"
                    value={gridRow3}
                    onChange={(e) => setGridRow3(e.target.value)}
                  />
                </div>
                <div className="item-control">
                  <label>项目4: </label>
                  <input
                    type="text"
                    value={gridRow4}
                    onChange={(e) => setGridRow4(e.target.value)}
                  />
                </div>
                <div className="item-control">
                  <label>项目5: </label>
                  <input
                    type="text"
                    value={gridRow5}
                    onChange={(e) => setGridRow5(e.target.value)}
                  />
                </div>
              </div>
              <p>定义项目在行方向上的起始和结束位置。</p>
              <p>示例：1 / 2、1 / span 2、auto</p>
            </div>

            <div className="property-group">
              <h3>3. justify-self - 单个项目主轴对齐</h3>
              <div className="control-group">
                <div className="item-control">
                  <label>项目1: </label>
                  <select
                    value={justifySelf1}
                    onChange={(e) => setJustifySelf1(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
                <div className="item-control">
                  <label>项目2: </label>
                  <select
                    value={justifySelf2}
                    onChange={(e) => setJustifySelf2(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
                <div className="item-control">
                  <label>项目3: </label>
                  <select
                    value={justifySelf3}
                    onChange={(e) => setJustifySelf3(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
                <div className="item-control">
                  <label>项目4: </label>
                  <select
                    value={justifySelf4}
                    onChange={(e) => setJustifySelf4(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
                <div className="item-control">
                  <label>项目5: </label>
                  <select
                    value={justifySelf5}
                    onChange={(e) => setJustifySelf5(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
              </div>
              <p>定义单个项目在单元格内主轴上的对齐方式。</p>
            </div>

            <div className="property-group">
              <h3>4. align-self - 单个项目交叉轴对齐</h3>
              <div className="control-group">
                <div className="item-control">
                  <label>项目1: </label>
                  <select
                    value={alignSelf1}
                    onChange={(e) => setAlignSelf1(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
                <div className="item-control">
                  <label>项目2: </label>
                  <select
                    value={alignSelf2}
                    onChange={(e) => setAlignSelf2(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
                <div className="item-control">
                  <label>项目3: </label>
                  <select
                    value={alignSelf3}
                    onChange={(e) => setAlignSelf3(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
                <div className="item-control">
                  <label>项目4: </label>
                  <select
                    value={alignSelf4}
                    onChange={(e) => setAlignSelf4(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
                <div className="item-control">
                  <label>项目5: </label>
                  <select
                    value={alignSelf5}
                    onChange={(e) => setAlignSelf5(e.target.value)}
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="flex-end">flex-end</option>
                    <option value="center">center</option>
                  </select>
                </div>
              </div>
              <p>定义单个项目在单元格内交叉轴上的对齐方式。</p>
            </div>
          </div>
        </div>

        {/* 右侧预览区域 */}
        <div className="preview-panel">
          {/* 演示区域 */}
          <div className="section">
            <h2>三、效果演示</h2>

            <div
              className="grid-container"
              style={{
                display: "grid",
                gridTemplateColumns: gridTemplateColumns,
                gridTemplateRows: gridTemplateRows,
                gap: gridGap,
                justifyContent: justifyContent,
                alignContent: alignContent,
                justifyItems: justifyItems,
                alignItems: alignItems,
                gridAutoColumns: gridAutoColumns,
                gridAutoRows: gridAutoRows,
                gridAutoFlow: gridAutoFlow,
                height: "400px",
                border: "2px solid #333",
                padding: "10px",
                margin: "20px 0",
                backgroundColor: "#f5f5f5",
              }}
            >
              <div
                className="grid-item item1"
                style={{
                  gridColumn: gridColumn1,
                  gridRow: gridRow1,
                  justifySelf: justifySelf1,
                  alignSelf: alignSelf1,
                  padding: "20px",
                  backgroundColor: "#646cff",
                  color: "white",
                  textAlign: "center",
                  borderRadius: "4px",
                }}
              >
                项目1
              </div>
              <div
                className="grid-item item2"
                style={{
                  gridColumn: gridColumn2,
                  gridRow: gridRow2,
                  justifySelf: justifySelf2,
                  alignSelf: alignSelf2,
                  padding: "20px",
                  backgroundColor: "#535bf2",
                  color: "white",
                  textAlign: "center",
                  borderRadius: "4px",
                }}
              >
                项目2
              </div>
              <div
                className="grid-item item3"
                style={{
                  gridColumn: gridColumn3,
                  gridRow: gridRow3,
                  justifySelf: justifySelf3,
                  alignSelf: alignSelf3,
                  padding: "20px",
                  backgroundColor: "#4f46e5",
                  color: "white",
                  textAlign: "center",
                  borderRadius: "4px",
                }}
              >
                项目3
              </div>
              <div
                className="grid-item item4"
                style={{
                  gridColumn: gridColumn4,
                  gridRow: gridRow4,
                  justifySelf: justifySelf4,
                  alignSelf: alignSelf4,
                  padding: "20px",
                  backgroundColor: "#4338ca",
                  color: "white",
                  textAlign: "center",
                  borderRadius: "4px",
                }}
              >
                项目4
              </div>
              <div
                className="grid-item item5"
                style={{
                  gridColumn: gridColumn5,
                  gridRow: gridRow5,
                  justifySelf: justifySelf5,
                  alignSelf: alignSelf5,
                  padding: "20px",
                  backgroundColor: "#3730a3",
                  color: "white",
                  textAlign: "center",
                  borderRadius: "4px",
                }}
              >
                项目5
              </div>
            </div>

            {/* 容器属性值展示 */}
            <div className="property-values">
              <h3>当前容器属性值：</h3>
              <p>
                display: grid; <br />
                grid-template-columns: {gridTemplateColumns}; <br />
                grid-template-rows: {gridTemplateRows}; <br />
                gap: {gridGap}; <br />
                justify-content: {justifyContent}; <br />
                align-content: {alignContent}; <br />
                justify-items: {justifyItems}; <br />
                align-items: {alignItems}; <br />
                grid-auto-columns: {gridAutoColumns}; <br />
                grid-auto-rows: {gridAutoRows}; <br />
                grid-auto-flow: {gridAutoFlow};
              </p>
            </div>
          </div>

          {/* 注意事项 */}
          <div className="section">
            <h2>四、Grid布局注意事项</h2>

            <div className="notes">
              <h3>1. 浏览器兼容性</h3>
              <p>
                Grid布局在现代浏览器中支持良好，但在IE10及以下版本中不支持。
              </p>

              <h3>2. 性能考虑</h3>
              <p>
                Grid布局的性能通常很好，但在处理复杂布局时，可能会比Flex布局慢一些。
              </p>

              <h3>3. 常见陷阱</h3>
              <ul>
                <li>
                  使用grid布局后，子元素的float、clear、vertical-align等属性将失效。
                </li>
                <li>
                  grid-template-columns和grid-template-rows的值需要正确设置，否则可能会导致布局混乱。
                </li>
                <li>
                  在使用grid-auto-flow时，需要注意dense关键字可能会导致项目顺序混乱。
                </li>
              </ul>

              <h3>4. 最佳实践</h3>
              <ul>
                <li>对于二维布局，优先使用Grid布局，而不是Flex布局。</li>
                <li>
                  合理使用repeat()函数来简化grid-template-columns和grid-template-rows的设置。
                </li>
                <li>使用minmax()函数来创建响应式的网格布局。</li>
                <li>
                  对于简单的一维布局，仍然使用Flex布局，因为它更简单、性能更好。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GridDemo;

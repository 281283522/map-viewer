import { useState, useEffect, useRef } from "react";
import styles from "./Test.module.scss";

const AMAP_KEY = "61037137803fa51759db615c94c099ce";
const AMAP_URL = `https://webapi.amap.com/maps?v=2.0&key=${AMAP_KEY}&plugin=AMap.Geolocation`;

function loadAMapScript() {
  return new Promise((resolve, reject) => {
    if (window.AMap) {
      resolve(window.AMap);
      return;
    }
    const script = document.createElement("script");
    script.src = AMAP_URL;
    script.async = true;
    script.onload = () => resolve(window.AMap);
    script.onerror = () => reject(new Error("高德地图脚本加载失败"));
    document.head.appendChild(script);
  });
}

function TestPage() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [position, setPosition] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let map = null;

    async function initMap() {
      try {
        const AMap = await loadAMapScript();

        // 初始化地图，默认中心设为北京（后续定位成功会重新定位）
        map = new AMap.Map(mapRef.current, {
          zoom: 15,
          center: [116.397428, 39.90923],
          mapStyle: "amap://styles/fresh",
          resizeEnable: true,
        });

        mapInstance.current = map;

        // 使用 AMap.Geolocation 进行定位
        const geolocation = new AMap.Geolocation({
          enableHighAccuracy: true,
          timeout: 10000,
          zoomToAccuracy: true,
          buttonPosition: "RB",
          buttonDom: null, // 使用自定义按钮
          showMarker: true,
          showCircle: true,
          panToLocation: true,
        });

        map.addControl(geolocation);

        geolocation.getCurrentPosition((status, result) => {
          if (status === "complete") {
            const { position: pos, addressComponent } = result;
            const info = {
              lat: pos.getLat(),
              lng: pos.getLng(),
              address: result.formattedAddress,
              province: addressComponent?.province || "",
              city: addressComponent?.city || "",
              district: addressComponent?.district || "",
              street: addressComponent?.street || "",
              adcode: addressComponent?.adcode || "",
            };
            setPosition(info);
            setStatus("success");

            // 添加定位标记
            new AMap.Marker({
              position: [info.lng, info.lat],
              map,
              title: "当前位置",
              animation: "AMAP_ANIMATION_DROP",
            });
          } else {
            setStatus("error");
            setErrorMsg(result.message || "定位失败");
          }
        });
      } catch (err) {
        setStatus("error");
        setErrorMsg(err.message || "地图加载失败，请检查网络");
      }
    }

    initMap();

    return () => {
      if (map) {
        map.destroy();
      }
    };
  }, []);

  return (
    <div className={styles.mapPage}>
      <div className={styles.mapHeader}>
        <h1>高德地图定位服务</h1>
        <p>基于高德 JS API 的网页定位-test1</p>
      </div>

      {/* 地图容器 */}
      <div ref={mapRef} className={styles.mapContainer} />

      {/* 状态与信息区域 */}
      <div className={styles.locationCard}>
        {status === "loading" && (
          <div className={styles.loadingState}>
            <div className={styles.spinner} />
            <p>正在定位中...</p>
          </div>
        )}

        {status === "error" && (
          <div className={styles.errorState}>
            <span className={styles.errorIcon}>⚠️</span>
            <p className={styles.errorText}>{errorMsg}</p>
            <button
              className={styles.retryBtn}
              onClick={() => window.location.reload()}
            >
              重新加载
            </button>
          </div>
        )}

        {status === "success" && position && (
          <div className={styles.successState}>
            <div className={styles.coordRow}>
              <span className={styles.label}>经度</span>
              <span className={styles.value}>{position.lng}</span>
            </div>
            <div className={styles.coordRow}>
              <span className={styles.label}>纬度</span>
              <span className={styles.value}>{position.lat}</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.addressRow}>
              <span className={styles.label}>地址</span>
              <span className={styles.value}>
                {position.province}
                {position.city}
                {position.district}
                {position.street}
              </span>
            </div>
            <div className={styles.addressRow}>
              <span className={styles.label}>详细</span>
              <span className={styles.value}>{position.address}</span>
            </div>
            <div className={styles.addressRow}>
              <span className={styles.label}>区域编码</span>
              <span className={styles.value}>{position.adcode}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TestPage;

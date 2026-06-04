import React from 'react';
// 注意：請確保你已經在終端機執行過 npm i qrcode.react
import { QRCodeSVG } from 'qrcode.react'; 

export default function HomePage() {
  
  // ==========================================
  // 😎 自訂區：你可以在這裡直接修改文字內容與連結
  // ==========================================
  const content = {
    mainTitleLine1: "哈囉",
    mainTitleLine2: "我是麻歆婗",
    subTitle: "C113156135",
    qrCodeText: "掃描這裡看網頁 📱",
    qrCodeUrl: "https://www.nkust.edu.tw/", // 👈 改成你的網頁實際網址
    videoText: "精選影片播放 🎬",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4" // 👈 改成你的影片檔案路徑或網址
  };

  // ==========================================
  // 🎨 顏色與樣式設定 (可自由調整 Hex Code)
  // ==========================================
  const styles = {
    container: {
      backgroundColor: '#000000', 
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: '"Microsoft JhengHei", sans-serif',
      padding: '20px'
    },
    card: {
      backgroundColor: '#FFFFFF', // 白色卡片主體
      borderRadius: '40px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
      padding: '40px 30px',
      maxWidth: '600px',
      width: '100%',
      textAlign: 'center',
      border: '1px solid #F0F0F0'
    },
    mainTitle: {
      color: '#8f9bf2', // 粉紅標題色
      fontSize: '28px',
      fontWeight: 'bold',
      lineHeight: '1.5',
      marginBottom: '25px'
    },
    subTitleContainer: {
      backgroundColor: '#58e19d', // 淡綠色小標背景
      borderRadius: '15px',
      padding: '10px 20px',
      display: 'inline-block',
      marginBottom: '35px'
    },
    subTitle: {
      color: '#a98c8c', // 灰綠色文字
      fontSize: '16px',
      margin: 0
    },
    buttonContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '15px',
      flexWrap: 'wrap',
      marginBottom: '40px'
    },
    btn: {
      padding: '12px 28px',
      borderRadius: '25px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      border: '3px solid #5C4033', // 深咖啡色粗邊框
      boxShadow: '0 4px 0 #5C4033', // 底部厚度陰影效果
      transition: 'all 0.1s ease'
    },
    // 三個按鈕各自的背景顏色
    btnChinese: { backgroundColor: '#C4C9E8', color: '#333' },
    btnEnglish: { backgroundColor: '#F9EBAE', color: '#333' },
    btnJapanese: { backgroundColor: '#EAA9CB', color: '#333' },
    
    sectionDivider: {
      borderTop: '2px solid #FFEBEB',
      margin: '30px 0'
    },
    sectionTitle: {
      color: '#F28F8F',
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px'
    },
    qrContainer: {
      backgroundColor: '#FFFFFF',
      border: '4px solid #5C4033',
      borderRadius: '20px',
      padding: '15px',
      display: 'inline-block',
      boxShadow: '0 6px 0 #5C4033'
    },
    videoContainer: {
      backgroundColor: '#000000',
      borderRadius: '25px',
      overflow: 'hidden',
      border: '4px solid #5C4033',
      boxShadow: '0 6px 0 #5C4033',
      maxWidth: '450px',
      margin: '0 auto'
    },
    video: {
      width: '100%',
      display: 'block'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        {/* 主標題 */}
        <h1 style={styles.mainTitle}>
          {content.mainTitleLine1}<br />{content.mainTitleLine2}
        </h1>

        {/* 副標題 */}
        <div style={styles.subTitleContainer}>
          <p style={styles.subTitle}>{content.subTitle}</p>
        </div>

        {/* 語言切換按鈕 */}
        <div style={styles.buttonContainer}>
          <button style={{...styles.btn, ...styles.btnChinese}}>繁體中文</button>
          <button style={{...styles.btn, ...styles.btnEnglish}}>English</button>
          <button style={{...styles.btn, ...styles.btnJapanese}}>日本語</button>
        </div>

        {/* 區隔線 */}
        <div style={styles.sectionDivider} />

        {/* ==========================================
            下半部：QR Code 區塊 (對應你的第二張圖)
           ========================================== */}
        <div style={{marginBottom: '40px'}}>
          <div style={styles.sectionTitle}>{content.qrCodeText}</div>
          <div style={styles.qrContainer}>
            <QRCodeSVG 
              value={content.qrCodeUrl} 
              size={150}
              fgColor="#5C4033" // QR code 線條顏色（配合咖啡色邊框）
              includeMargin={true}
            />
          </div>
        </div>

        {/* 區隔線 */}
        <div style={styles.sectionDivider} />

        {/* ==========================================
            下半部：影片播放區塊 (對應你的第三張圖)
           ========================================== */}
        <div>
          <div style={styles.sectionTitle}>{content.videoText}</div>
          <div style={styles.videoContainer}>
            <video 
              controls 
              style={styles.video}
              src={content.videoUrl}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
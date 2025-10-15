import { ErrorBoundary } from "react-error-boundary";
import { motion } from "framer-motion"; // برای انیمیشن ساده دکمه

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "linear-gradient(135deg, #f2f2f2, #d9e4f5)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "2rem 3rem",
          borderRadius: "20px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
          textAlign: "center",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <h1
          style={{
            fontSize: "2.2rem",
            marginBottom: "0.5rem",
            color: "#ff4d6d",
          }}
        >
          😞 اوه! خطایی رخ داد
        </h1>
        <p style={{ fontSize: "1rem", marginBottom: "2rem", color: "#555" }}>
          {error?.message || "مشکل ناشناخته"}
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetErrorBoundary}
          style={{
            padding: "0.75rem 1.5rem",
            borderRadius: "12px",
            border: "none",
            background: "linear-gradient(90deg, #ff6a00, #ee0979)",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            transition: "all 0.2s ease",
          }}
        >
          رفرش صفحه
        </motion.button>
      </div>
    </div>
  );
}

export default function AppErrorBoundary({ children }) {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => window.location.reload()}
    >
      {children}
    </ErrorBoundary>
  );
}

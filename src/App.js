import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup"; // 1. 引入 Yup
import { FcBusinessman, FcContacts } from "react-icons/fc";

export default function App() {
  
  // 2. 用 Yup 定義驗證規則（取代舊的 validate 函式）
  const formSchema = Yup.object({
    name: Yup.string()
      .required("Name must not be empty.")
      .max(15, "Must be 15 characters or less."),
    email: Yup.string()
      .required("Email must not be empty.")
      .email("Please enter a valid email. (e.g., example@domain.com)")
  });

  const formik = useFormik({
    initialValues: { name: "", email: "" },
    // 3. 改用 validationSchema 帶入 Yup 的規則
    validationSchema: formSchema, 
    onSubmit: (values, { resetForm }) => {
      alert("表單送出成功！");
      resetForm();
    }
  });

  return (
    <form onSubmit={formik.handleSubmit} style={{ padding: "20px", maxWidth: "400px" }}>
      {/* 畫面 HTML 部分完全不需要修改，Formik 會自動對接 Yup 的錯誤訊息！ */}
      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="name" style={{ display: "block", marginBottom: "6px" }}>Your Name</label>
        <div style={{ display: "flex", alignItems: "center", border: formik.touched.name && formik.errors.name ? "1px solid red" : "1px solid #ccc", borderRadius: "4px", padding: "6px 8px" }}>
          <FcBusinessman size="20px" style={{ marginRight: "8px" }} />
          <input type="text" id="name" name="name" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.name} style={{ width: "100%", border: "none", outline: "none" }} />
        </div>
        {formik.touched.name && formik.errors.name && <div style={{ color: "red", fontSize: "14px", marginTop: "4px" }}>{formik.errors.name}</div>}
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="email" style={{ display: "block", marginBottom: "6px" }}>Your E-Mail</label>
        <div style={{ display: "flex", alignItems: "center", border: formik.touched.email && formik.errors.email ? "1px solid red" : "1px solid #ccc", borderRadius: "4px", padding: "6px 8px" }}>
          <FcContacts size="20px" style={{ marginRight: "8px" }} />
          <input type="email" id="email" name="email" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.email} style={{ width: "100%", border: "none", outline: "none" }} />
        </div>
        {formik.touched.email && formik.errors.email && <div style={{ color: "red", fontSize: "14px", marginTop: "4px" }}>{formik.errors.email}</div>}
      </div>

      <button type="submit" style={{ padding: "8px 16px", cursor: "pointer", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "4px" }}>Submit</button>
    </form>
  );
}
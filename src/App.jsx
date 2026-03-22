import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Personnel from "./pages/Personnel";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import PersonnelDetail from "./pages/PersonnelDetail";
import Paths from "./pages/Paths";
import Frontend from "./pages/Frontend";
import Backend from "./pages/Backend";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/personnel" element={<Personnel />} />
        <Route path="/personnel/:email" element={<PersonnelDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/paths" element={<Paths />}>
          <Route path="frontend" element={<Frontend />} />
          <Route path="backend" element={<Backend />} />
        </Route>
        <Route path="*" element={<Navigate to={"/"} />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;

// import { useState } from "react";
// import "./App.css";
// import "./styles/shopping.css";
// import Header from "./components/shopping-app/Header";
// import Main from "./components/shopping-app/Main";
// import Language from "./components/language-app/Language";
// import "./styles/language.css";
// import Fetch from "./components/fetch-app/fetch";
// import "./styles/fetch.css";

// const App = () => {
//   const [items, setItems] = useState([]);
//   const addItem = (newItem) => setItems((items) => [...items, newItem]);

//   const deleteItem = (id) =>
//     setItems((items) => items.filter((item) => item.id !== id));

//   const done = (id) => {
//     setItems((items) =>
//       items.map((item) =>
//         item.id === id ? { ...item, packed: !item.packed } : item
//       )
//     );
//   };

//   return (
//     <>
//       <section className="shopping-app">
//         <Header />
//         <Main
//           items={items}
//           addItem={addItem}
//           deleteItem={deleteItem}
//           done={done}
//         />
//       </section>
//       <section className="fetch-app">
//         <Fetch />
//       </section>
//       <section className="language-app">
//         <Language />
//       </section>
//     </>
//   );
// };

// export default App;

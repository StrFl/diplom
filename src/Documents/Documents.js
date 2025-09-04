import "./Documents.css";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [title, setTitle] = useState("");
  const [fileType, setFileType] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    async function fetchDocuments() {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000//api/documents/"
        );
        setDocuments(response.data);
      } catch (error) {
        console.error("Ошибка при загрузке документов:", error);
      }
    }

    fetchDocuments();
  }, []);

  const fetchFilteredDocuments = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000//api/documents/filter/",
        {
          params: {
            title,
            fileType,
            date,
          },
        }
      );
      setDocuments(response.data);
    } catch (error) {
      console.error("Ошибка при фильтрации документов:", error);
    }
  };

  return (
    <div className="main">
      <Header />

      <div className="docs-title">
        Нормативные правовые акты, изданные и <br />
        разработанные ФНС России
      </div>

      <section>
        <div className="docs-main">
          <div className="row">
            <div className="docs-filter">
              <div className="docs-filter-title">Название документа</div>
              <div className="docs-filter-input">
                <input
                  className="filter-input"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                  }}
                ></input>
              </div>
              <div className="docs-filter-title">Дата подписания</div>
              <div className="docs-filter-input">
                <input
                  className="filter-input"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                  }}
                ></input>
              </div>
              <div className="docs-filter-title">Вид документа</div>
              <div className="docs-filter-input">
                <input
                  className="filter-input"
                  value={fileType}
                  onChange={(e) => {
                    setFileType(e.target.value);
                  }}
                ></input>
              </div>

              <div className="docs-filter-btn">
                <button className="filter-btn" onClick={fetchFilteredDocuments}>
                  Применить
                </button>
              </div>
            </div>

            <div className="docs-filter-result">
              {/* Отображение загруженных документов */}
              {documents.map((document) => (
                <div key={document.title} className="filter-res">
                  <div className="fil-res-title">{document.title}</div>
                  <div className="row">
                    <div className="fil-res-type">{document.fileType}</div>
                    <div className="fil-res-type fil-res-margin-right">
                      {document.date}
                    </div>
                    <div className="fil-res-btn">
                      {/* Кнопка для скачивания документа */}
                      <Link
                        to={
                          "http://127.0.0.1:8000//api/documents/" +
                          document.slug +
                          "/download/"
                        }
                        className="res-btn"
                      >
                        Скачать
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Documents;

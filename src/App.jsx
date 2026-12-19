import React, { useState } from 'react'
import './App.css';

const App = () => {

  const [text, setText] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [sentenceCount, setSentenceCount] = useState(0);
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("hi");

  const handlesTextChange = (e) => {

    const inputText = e.target.value
    setText(inputText);

    //Calculate words

    const words = inputText.trim().split(/\s+/);
    setWordCount(inputText.trim() === "" ? 0 : words.length);


    // Calculate sentance

    const sentences = inputText
      .trim()
      .split(/[.!?]+/)
      .filter(sentence => sentence.trim().length > 0);

    setSentenceCount(sentences.length);
  }

  const resetCounter = () => {
    setText("");
    setWordCount(0);
    setSentenceCount(0);
    setTranslatedText("");
    setSourceLang("en");
    setTargetLang("hi");

  }

  const translateText = async () => {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`;

    const response = await fetch(url);
    const data = await response.json();

    setTranslatedText(data.responseData.translatedText);
  };

  return(
    <div className='Container'>
      <div className='Container_middle'>

        {/* Right section */}
        <div className='right'>

            <div className="panel-nav">
              <h2>Text Input</h2>
            </div>

            <textarea className='text-imput'
            value={text}
            onChange={handlesTextChange}
            rows='6'
            placeholder='Type or paste your content'/>

            <div className="action-stats">
              <button className="button-Del" onClick={resetCounter}>
                Delete
              </button>

              <div className="stats-container">
                <div className="stat-box">
                  <span>Words</span>
                  <strong>{wordCount}</strong>
                </div>

                <div className="stat-box">
                  <span>Sentences</span>
                  <strong>{sentenceCount}</strong>
                </div>
              </div>
            </div>
        </div>

        {/* left section */}
        <div className='left'>

          <div className="panel-nav">
            <h2>Translate</h2>

            <div className="dropdown-container">
              <div className="from">
                <select
                  value={sourceLang}
                  onChange={(e) => setSourceLang(e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="mr">Marathi</option>
                  <option value="bn">Bangla</option>
                  <option value="ta">Tamil</option>
                </select>
              </div>

              <div className="to">
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                >
                  <option value="hi">Hindi</option>
                  <option value="en">English</option>
                  <option value="mr">Marathi</option>
                  <option value="bn">Bangla</option>
                  <option value="ta">Tamil</option>
                </select>
              </div>
            </div>
          </div>
          <div className='translation-output'>
              {translatedText}
          </div>

          <div className="translation-header">
            <button onClick={translateText}>
              Translate
            </button>
          </div>
                    
        </div>
      </div>
    </div>
  )
}

export default App;
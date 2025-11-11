import React, { useState, useEffect } from "react";
import "./RandomMeme.css";

export default function RandomMeme() {
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    imageUrl: "http://i.imgflip.com/1bij.jpg",
  });
  const [allMemes, setAllMemes] = useState([]);

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => setAllMemes(data.data.memes));
  }, []);

  function getMemeImage() {
    const randomNumber = Math.floor(Math.random() * allMemes.length);
    const newMemeUrl = allMemes[randomNumber].url;
    setMeme((prevMeme) => ({
      ...prevMeme,
      imageUrl: newMemeUrl,
    }));
  }

  function handleChange(event) {
    const { value, name } = event.target;
    setMeme((prevMeme) => ({
      ...prevMeme,
      [name]: value,
    }));
  }

  return (
    <div className="meme-page">
      <h1 className="meme-title">Random Meme Generator 🤪</h1>

      <div className="meme-info">
        <h2>What’s happening here?</h2>
        <p>
          This meme generator uses <code>useState</code> to manage meme text and image,
          and <code>useEffect</code> to fetch meme templates from an API once when the component loads.
        </p>
        <ul>
          <li>🧠 <b>useState:</b> Tracks meme text and image</li>
          <li>⚙️ <b>useEffect:</b> Fetches memes from the API</li>
          <li>🎲 <b>Randomization:</b> Picks a random meme each click</li>
        </ul>
      </div>

      <div className="meme-form">
        <label>
          Top Text
          <input
            type="text"
            placeholder="One does not simply"
            name="topText"
            onChange={handleChange}
            value={meme.topText}
          />
        </label>

        <label>
          Bottom Text
          <input
            type="text"
            placeholder="Walk into Mordor"
            name="bottomText"
            onChange={handleChange}
            value={meme.bottomText}
          />
        </label>

        <button onClick={getMemeImage}>Get a new meme image 🖼</button>
      </div>

      <div className="meme-display">
        <img src={meme.imageUrl} alt="Meme" />
        <span className="top">{meme.topText}</span>
        <span className="bottom">{meme.bottomText}</span>
      </div>
    </div>
  );
}

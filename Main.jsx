import React, { useContext } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { context } from '../../context/context';

const Main = () => {
    const {
        onSent,
        recentPrompt,
        showResult,
        loading,
        resultData,
        setInput,
        input,
    } = useContext(context);

    // Template options
    const prompts = [
        {
            text: 'Suggest beautiful places to see on an upcoming road trip',
            icon: assets.compass_icon,
        },
        {
            text: 'Briefly summarize this concept: Urban Planning',
            icon: assets.bulb_icon,
        },
        {
            text: 'Brainstorm team bonding activities for our work',
            icon: assets.message_icon,
        },
        {
            text: 'Improve the readability of the following code',
            icon: assets.code_icon,
        },
    ];

    return (
        <div className="main">
            {/* Top Nav */}
            <div className="nav">
                <p>Gemini</p>
                <img src={assets.user_icon} alt="User Icon" />
            </div>

            {/* Main Body */}
            <div className="main-container">
                {!showResult ? (
                    <>
                        <div className="greet">
                            <p><span>Hello, aryan.</span></p>
                            <p>How can I help you today?</p>
                        </div>

                        <div className="cards">
                            {prompts.map((item, index) => (
                                <div className="card" key={index} onClick={() => onSent(item.text)}>
                                    <p>{item.text}</p>
                                    <img src={item.icon} alt="Icon" />
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="result">
                        <div className="result-title">
                            <img src={assets.user_icon} alt="User" />
                            <p>{recentPrompt}</p>
                        </div>

                        <div className="result-data">
                            <img src={assets.gemini_icon} alt="Gemini" />
                            {loading ? (
                                <div className="loader">
                                    <hr />
                                    <hr />
                                    <hr />
                                </div>
                            ) : (
                                <p
                                    dangerouslySetInnerHTML={{ __html: resultData || "<i>No response.</i>" }}
                                />
                            )}
                        </div>
                    </div>
                )}

                {/* Prompt Input */}
                <div className="main-bottom">
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Enter a prompt here."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && onSent(input)}
                        />
                        <div>
                            <img src={assets.gallery_icon} alt="Gallery" />
                            <img src={assets.mic_icon} alt="Mic" />
                            {input.trim() && (
                                <img
                                    src={assets.send_icon}
                                    alt="Send"
                                    onClick={onSent}
                                    style={{ cursor: 'pointer' }}
                                />
                            )}
                        </div>
                    </div>
                    <p className="bottom-info">
                        Gemini may display inaccurate info, including about people.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Main;

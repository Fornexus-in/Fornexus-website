function Questions({ title, items }) {
    return (
        <div className="questions">
            <h2>{title}</h2>
            <div className="question-list">
                {items.map(([question, answer]) => (
                    <div key={question}>
                        <h3>{question}</h3>
                        <p>{answer}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Questions;

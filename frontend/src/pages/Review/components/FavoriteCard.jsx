import { SpeakerHigh, HeartStraight } from "@phosphor-icons/react";

import "./FavoriteCard.css";

function FavoriteCard({ sentence, onRemoveFavorite }) {
  const speak = () => {
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(sentence.japanese);

    utterance.lang = "ja-JP";
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voices = speechSynthesis.getVoices();

    const kyoko = voices.find(
      (voice) => voice.lang === "ja-JP" && voice.name.includes("Kyoko")
    );

    if (kyoko) {
      utterance.voice = kyoko;
    }

    speechSynthesis.speak(utterance);
  };

  const handleRemoveFavorite = () => {
    onRemoveFavorite?.(sentence.id);
  };

  return (
    <article className="review-item">
      <div className="review-item-actions">
        <button
          type="button"
          className="review-favorite-button"
          onClick={handleRemoveFavorite}
          aria-label="저장 해제"
        >
          <HeartStraight size={21} weight="fill" />
        </button>

        <button
          type="button"
          className="review-speak-button"
          onClick={speak}
          aria-label="문장 듣기"
        >
          <SpeakerHigh size={20} weight="fill" />
        </button>
      </div>

      <p className="review-japanese">{sentence.japanese}</p>

      <p className="review-romanization">{sentence.romanization}</p>

      <p className="review-korean">{sentence.korean}</p>
    </article>
  );
}

export default FavoriteCard;

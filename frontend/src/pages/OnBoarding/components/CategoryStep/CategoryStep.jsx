import "./CategoryStep.css";
import mapmoko from "../../../../assets/images/mapmoko.svg";
import trainIcon from "../../../../assets/images/train.svg";
import shoppingIcon from "../../../../assets/images/shopping.svg";
import dailyIcon from "../../../../assets/images/daily.svg";
import hotelIcon from "../../../../assets/images/hotel.svg";
import foodIcon from "../../../../assets/images/food.svg";
import { Check } from "@phosphor-icons/react";

const categoryList = [
  {
    value: "TRAIN",
    icon: trainIcon,
    title: "전철",
  },
  {
    value: "RESTAURANT",
    icon: foodIcon,
    title: "음식점",
  },
  {
    value: "SHOPPING",
    icon: shoppingIcon,
    title: "쇼핑",
  },
  {
    value: "HOTEL",
    icon: hotelIcon,
    title: "호텔",
  },
  {
    value: "DAILY",
    icon: dailyIcon,
    title: "일상회화",
  },
];



function CategoryStep({
  categories,
  toggleCategory,
  onFinish,
}) {

  
  return (
    <div className="category-step">
      <div className="category-title">
        <img
            src={mapmoko}
            alt="책읽는 모코"
            className="mapmoko"
        />
        <h2 className="">
          어떤 상황을
          <br />
          <span>먼저 배우고</span> 싶어?
        </h2>

        <p className="category-subtitle">
          모코가 딱 맞는 문장을 준비해 줄게!
        </p>
      </div>

      <div className="category-notice">
        <span>관심 있는 상황을 모두 선택해도 돼! (최대 3개)</span>
    </div>

      <div className="category-grid">

        {categoryList.map((item) => {

  const selected = categories.includes(item.value);

  return (
    <div
      key={item.value}
      className={selected ? "category-card active" : "category-card"}
      onClick={() => toggleCategory(item.value)}
    >
      {selected && (
        <div className="check-circle cate">
          <Check size={12} weight="bold" />
        </div>
      )}

      <span className="category-icon">
        <img src={item.icon} alt={item.title} />
      </span>

      <span className="category-name">
        {item.title}
      </span>
    </div>
  );

})}

      </div>

      <button
        className="finish-button"
        disabled={categories.length === 0}
        onClick={onFinish}
      >
        시작하기
      </button>

    </div>
  );
}

export default CategoryStep;
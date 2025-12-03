import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("female");
  const [activity, setActivity] = useState("strong");
  const [calcium, setCalcium] = useState("good");
  const [vitaminD, setVitaminD] = useState("good");
  const [smoking, setSmoking] = useState("no");
  const [alcohol, setAlcohol] = useState("low");
  const [familyHistory, setFamilyHistory] = useState("no");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const inputBase =
    "w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm";

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const ageNum = Number(age);
    if (!ageNum || ageNum < 18) {
      setError("Please enter a valid age (18+).");
      return;
    }

    const score = calculateScore({
      age: ageNum,
      activity,
      calcium,
      vitaminD,
      smoking,
      alcohol,
      familyHistory,
    });

    const zone = classifyBoneLifestyle(score, ageNum);
    const interpretation = interpretZone(zone);
    const lifestyleTips = lifestyleAdvice(zone);

    setResult({
      zone,
      score,
      interpretation,
      lifestyleTips,
      answers: {
        age: ageNum,
        sex,
        activity,
        calcium,
        vitaminD,
        smoking,
        alcohol,
        familyHistory,
      },
    });
  };

  const calculateScore = ({
    age,
    activity,
    calcium,
    vitaminD,
    smoking,
    alcohol,
    familyHistory,
  }) => {
    let score = 0;

    // Age (older = more risk points)
    if (age >= 65) score += 4;
    else if (age >= 50) score += 3;
    else if (age >= 30) score += 1;

    // Weight-bearing / strength activity
    if (activity === "some") score += 2;
    else if (activity === "low") score += 4;

    // Calcium intake
    if (calcium === "okay") score += 1;
    else if (calcium === "low") score += 3;

    // Vitamin D / sun exposure
    if (vitaminD === "limited") score += 2;
    else if (vitaminD === "veryLow") score += 4;

    // Smoking
    if (smoking === "yes") score += 4;

    // Alcohol
    if (alcohol === "moderate") score += 1;
    else if (alcohol === "high") score += 3;

    // Family history
    if (familyHistory === "yes") score += 4;

    return score;
  };

  const classifyBoneLifestyle = (score, age) => {
    // Lower score = more supportive lifestyle. Educational only.
    if (score <= 5) {
      return {
        level: "supportive",
        label: "Supportive Lifestyle Pattern",
        description:
          "Your answers suggest several lifestyle habits that often support bone health.",
      };
    }

    if (score <= 11) {
      return {
        level: "mixed",
        label: "Mixed Lifestyle Pattern",
        description:
          "You have a mix of helpful and more challenging factors for bone health.",
      };
    }

    return {
      level: "attention",
      label: "Needs Attention Pattern",
      description:
        "There are multiple lifestyle or background factors that can challenge bone strength.",
    };
  };

  const interpretZone = (zone) => {
    switch (zone.level) {
      case "supportive":
        return (
          "Overall, this score suggests that your current habits may be reasonably friendly " +
          "to long-term bone health. Keeping up weight-bearing movement, adequate calcium and vitamin D, " +
          "and avoiding smoking can help you maintain that support as you age."
        );
      case "mixed":
        return (
          "This score reflects a mix of protective and less protective influences for your bones. " +
          "Small changes in movement, nutrition, or smoking/alcohol habits can still make a real difference, " +
          "especially over many years."
        );
      case "attention":
        return (
          "Your answers include several factors that may be harder on bone health over time, such as low activity, " +
          "limited calcium or vitamin D, smoking, higher alcohol intake, or a strong family history. " +
          "This doesn’t diagnose osteoporosis, but it’s a clear signal to talk with a healthcare professional " +
          "about your bones and possible tests or changes."
        );
      default:
        return "";
    }
  };

  const lifestyleAdvice = (zone) => {
    const general = [
      "Include some weight-bearing activity most days (e.g., walking, stairs, light jogging, dancing) if it is safe for you.",
      "Add simple strength work 2–3 days per week (bands, light weights, or bodyweight) to challenge muscles and bones.",
      "Aim for regular sources of calcium such as dairy, fortified plant milks, leafy greens, tofu set with calcium, or canned fish with soft bones.",
      "Speak with a healthcare professional about vitamin D needs and whether a supplement is appropriate in your region.",
      "Take fall-prevention seriously: clear clutter, use good lighting, and consider balance exercises if advised.",
    ];

    switch (zone.level) {
      case "supportive":
        return [
          "Keep your current positive habits consistent over the long term.",
          "Check in with a healthcare professional about bone health around midlife or menopause/andropause.",
          ...general,
        ];
      case "mixed":
        return [
          "Choose one or two small habits to improve first (e.g., one extra walk per week, or adding a calcium-rich snack).",
          "If you drink alcohol, aim to keep it within recommended limits and have some alcohol-free days.",
          "If you smoke, ask about support options for reducing or quitting—this can benefit both bones and general health.",
          ...general,
        ];
      case "attention":
        return [
          "Bring up bone health specifically at your next medical visit, especially if you’re 50+ or have had a low-impact fracture.",
          "Ask whether bone density testing (DEXA) or blood tests might be relevant for you.",
          "If smoking or high alcohol intake is part of your score, ask for help with change plans rather than trying to do everything alone.",
          ...general,
        ];
      default:
        return general;
    }
  };

  const badgeClass = (level) => {
    switch (level) {
      case "supportive":
        return "bg-emerald-100 text-emerald-700";
      case "mixed":
        return "bg-yellow-100 text-yellow-700";
      case "attention":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-2">
          Bone Health Lifestyle Score
        </h2>
        <p className="text-gray-500 text-sm text-center mb-5">
          A simple check of habits that can influence bone strength over time.
          This tool is educational only and{" "}
          <span className="font-semibold">not</span> a diagnosis or substitute
          for medical advice.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Age + Sex */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium block">Age (years)</label>
              <input
                className={inputBase}
                type="number"
                placeholder="e.g. 45"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium block">Sex</label>
              <select
                className={inputBase}
                value={sex}
                onChange={(e) => setSex(e.target.value)}
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other / Prefer not to say</option>
              </select>
            </div>
          </div>

          {/* Activity */}
          <div className="space-y-1">
            <label className="text-sm font-medium block">
              Weekly weight-bearing / strength activity
            </label>
            <select
              className={inputBase}
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
            >
              <option value="strong">
                3+ days/week of walking, stairs, dancing, or strength work
              </option>
              <option value="some">
                1–2 days/week of these activities
              </option>
              <option value="low">
                Rarely or almost never
              </option>
            </select>
          </div>

          {/* Calcium */}
          <div className="space-y-1">
            <label className="text-sm font-medium block">
              Typical calcium intake
            </label>
            <select
              className={inputBase}
              value={calcium}
              onChange={(e) => setCalcium(e.target.value)}
            >
              <option value="good">
                Several calcium-rich foods most days
              </option>
              <option value="okay">
                Some calcium-rich foods, but not every day
              </option>
              <option value="low">
                Very little / I rarely think about calcium
              </option>
            </select>
          </div>

          {/* Vitamin D / sun */}
          <div className="space-y-1">
            <label className="text-sm font-medium block">
              Vitamin D / sun exposure
            </label>
            <select
              className={inputBase}
              value={vitaminD}
              onChange={(e) => setVitaminD(e.target.value)}
            >
              <option value="good">
                Regular safe sun OR taking a vitamin D supplement (as advised)
              </option>
              <option value="limited">
                Some sun but I’m unsure if it’s enough, no supplement
              </option>
              <option value="veryLow">
                Very little sun and no supplement
              </option>
            </select>
          </div>

          {/* Smoking */}
          <div className="space-y-1">
            <label className="text-sm font-medium block">Smoking</label>
            <select
              className={inputBase}
              value={smoking}
              onChange={(e) => setSmoking(e.target.value)}
            >
              <option value="no">I do not smoke</option>
              <option value="yes">I smoke currently</option>
            </select>
          </div>

          {/* Alcohol */}
          <div className="space-y-1">
            <label className="text-sm font-medium block">
              Alcohol intake (typical week)
            </label>
            <select
              className={inputBase}
              value={alcohol}
              onChange={(e) => setAlcohol(e.target.value)}
            >
              <option value="low">
                None or only occasionally
              </option>
              <option value="moderate">
                Moderate (usually within guidelines)
              </option>
              <option value="high">
                Frequent or heavy drinking
              </option>
            </select>
          </div>

          {/* Family history */}
          <div className="space-y-1">
            <label className="text-sm font-medium block">
              Family history of osteoporosis or hip fracture (50+)
            </label>
            <select
              className={inputBase}
              value={familyHistory}
              onChange={(e) => setFamilyHistory(e.target.value)}
            >
              <option value="no">No / not that I know of</option>
              <option value="yes">
                Yes, in a close family member
              </option>
            </select>
          </div>

          <p className="text-[11px] text-gray-400">
            Answer based on your usual patterns over the last few months, not a
            single unusually good or bad week.
          </p>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm transition"
          >
            Calculate Lifestyle Score
          </button>
        </form>

        {/* ERROR */}
        {error && (
          <p className="mt-4 bg-red-100 text-red-600 p-3 rounded-lg text-sm">
            {error}
          </p>
        )}

        {/* RESULT */}
        {result && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-medium">
                Your Bone Health Lifestyle Score
              </h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-semibold ${badgeClass(
                  result.zone.level
                )}`}
              >
                {result.zone.label}
              </span>
            </div>

            <p className="text-xs text-gray-400 mb-1">
              Score (higher = more potential challenges):{" "}
              <span className="font-semibold">{result.score}</span>
            </p>

            <p className="text-sm text-gray-700 mb-2">
              {result.zone.description}
            </p>

            <p className="text-sm text-gray-700 mb-3">
              {result.interpretation}
            </p>

            {result.lifestyleTips?.length > 0 && (
              <>
                <h4 className="text-sm font-semibold mb-1">
                  Bone-friendly lifestyle ideas:
                </h4>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                  {result.lifestyleTips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </>
            )}

            <hr className="my-3" />

            <p className="text-[11px] text-gray-400">
              This tool does not diagnose osteoporosis or any medical condition.
              It only reflects general patterns based on your answers. If you’ve
              had fractures from minor falls, are post-menopausal, are 50+ with
              risk factors, or are worried about your bones, please discuss this
              with a doctor or qualified healthcare professional.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

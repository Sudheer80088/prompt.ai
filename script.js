/**
 * ✅ AI Prompt Optimizer - FINAL WORKING VERSION
 * Actually fixes and improves user prompts using smart rules
 */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("promptForm");
  const userPromptInput = document.getElementById("userPrompt");
  const originalText = document.getElementById("originalText");
  const optimizedText = document.getElementById("optimizedText");
  const resultsSection = document.getElementById("results");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawPrompt = userPromptInput.value.trim();

    if (!rawPrompt) return;

    // Show original
    originalText.textContent = rawPrompt;

    // Optimize the prompt
    const optimizedPrompt = optimizePrompt(rawPrompt);

    // Show optimized
    optimizedText.textContent = optimizedPrompt;

    // Show results
    resultsSection.classList.remove("hidden");
  });

  /**
   * Enhances a raw prompt using AI prompt engineering best practices
   * @param {string} prompt
   * @returns {string}
   */
  function optimizePrompt(prompt) {
    let improved = prompt.trim();

    // 1. Capitalize first letter
    if (improved.length > 0) {
      improved = improved.charAt(0).toUpperCase() + improved.slice(1);
    }

    // 2. Expand common weak verbs
    const verbMap = {
      "write": "Write a well-structured and engaging",
      "make": "Create a clear and detailed",
      "tell": "Tell a compelling and vivid",
      "explain": "Explain in a clear, step-by-step manner",
      "summarize": "Provide a concise yet comprehensive summary of",
      "describe": "Describe in rich detail",
      "generate": "Generate a high-quality, accurate",
      "give": "Provide a clear and complete"
    };

    Object.entries(verbMap).forEach(([bad, good]) => {
      const regex = new RegExp(`^\\s*${bad}\\s+`, 'i');
      if (regex.test(improved)) {
        improved = improved.replace(regex, good + " ");
      }
    });

    // 3. Add clarity and specificity if too vague
    const vagueWords = ["something", "stuff", "thing", "maybe", "a bit"];
    const isVague = vagueWords.some(word => improved.toLowerCase().includes(word));

    if (improved.length < 40 || isVague) {
      improved += " with specific examples, clear structure, and detailed explanations.";
    }

    // 4. Encourage step-by-step thinking (Chain-of-Thought)
    if (!improved.includes("step by step") &&
        !improved.includes("explain why") &&
        !improved.includes("reasoning")) {
      improved += " Think step by step before providing the final answer.";
    }

    // 5. Add role for better AI alignment
    if (!improved.match(/as an? [a-zA-Z\s]+expert/i)) {
      improved = "Act as an expert in the subject. " + improved;
    }

    // 6. Ensure it ends with punctuation
    if (![". ", "? ", "! "].some(punc => improved.endsWith(punc))) {
      if (!improved.endsWith(".")) improved += ".";
    }

    // 7. Trim and clean
    improved = improved.replace(/\s+/g, " ").trim();

    return improved;
  }
});
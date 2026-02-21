document.getElementById('year').textContent = new Date().getFullYear();

const rewriteBtn = document.getElementById('rewriteBtn');
const userPromptEl = document.getElementById('userPrompt');
const goalSelectEl = document.getElementById('goalSelect');
const optimizedPromptEl = document.getElementById('optimizedPrompt');
const explanationTextEl = document.getElementById('explanationText');
const copyOptimizedBtn = document.getElementById('copyOptimizedBtn');

rewriteBtn.addEventListener('click', () => {
  const original = userPromptEl.value.trim();
  const goal = goalSelectEl.value;

  if (!original) {
    explanationTextEl.textContent = 'Please enter a prompt first.';
    optimizedPromptEl.value = '';
    return;
  }

  const goalTextMap = {
    write: 'writing or editing content',
    research: 'researching or explaining a topic',
    code: 'writing or debugging code',
    analyze: 'analyzing data or text',
    brainstorm: 'brainstorming ideas',
    other: 'completing the user’s goal'
  };

  const optimized = `
You are an AI assistant helping with ${goalTextMap[goal]}.

Task:
- Read the user’s request carefully.
- Ask for clarification only if necessary.
- Provide a clear, structured, and helpful response.

User’s request:
"${original}"

Instructions:
- Be specific and concise.
- Use step-by-step reasoning when helpful.
- Highlight key points or actions.
`.trim();

  optimizedPromptEl.value = optimized;
  explanationTextEl.textContent =
    'This version gives the AI a clear role, defines the task, includes the original request, and adds explicit instructions.';
});

copyOptimizedBtn.addEventListener('click', () => {
  optimizedPromptEl.select();
  document.execCommand('copy');
  explanationTextEl.textContent = 'Optimized prompt copied.';
});

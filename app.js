const onboardingSteps = [
  {
    id: "disconnect",
    title: "最近，什么最让你感觉自己和世界失去连接？",
    description:
      "Kogi 文化认为现代人的问题不是不知道，而是遗忘。先说出你现在最明显的断裂感。",
    choices: [
      {
        title: "一直很忙",
        body: "我总在切换任务，几乎感受不到自己。",
      },
      {
        title: "情绪堆住了",
        body: "很多感受卡在身体里，但我没有地方放。",
      },
      {
        title: "和自然断开了",
        body: "我很久没有认真看过树、月亮、风和水。",
      },
      {
        title: "关系太嘈杂",
        body: "和很多人连接着，但没有真正安静的关系。",
      },
    ],
  },
  {
    id: "place",
    title: "如果今天要选一个地方，作为你重新连接世界的起点，它会是什么？",
    description:
      "高基人会和树、水、石头、洞穴建立关系。你的“圣地”不必宏大，只要你愿意反复回去。",
    choices: [
      {
        title: "一棵树",
        body: "楼下、公园、路边都可以，只要我愿意反复去看它。",
      },
      {
        title: "一扇窗",
        body: "我想先从每天都能看见的天光和天气开始。",
      },
      {
        title: "一段水边",
        body: "河流、小溪、湖边，或任何让我安静下来的水。",
      },
      {
        title: "一块安静角落",
        body: "天台、楼梯间、墓园、长椅，只要它能接住我。",
      },
    ],
  },
  {
    id: "intention",
    title: "你更希望自己先恢复什么？",
    description:
      "Kogi 不是提供标准答案，而是帮助你重建感知、节律和地点关系。",
    choices: [
      {
        title: "放下负荷",
        body: "我想先学会把情绪从身体里松开。",
      },
      {
        title: "重建节律",
        body: "我想从日常里恢复一点稳定和呼吸感。",
      },
      {
        title: "重新感受",
        body: "我想重新练习听见环境、身体和内心。",
      },
      {
        title: "建立仪式",
        body: "我想让这件事不是聊天，而是有可重复的方式。",
      },
    ],
  },
];

const state = {
  stepIndex: 0,
  answers: {},
  messages: [],
};

const onboardingView = document.querySelector("#onboarding-view");
const summaryView = document.querySelector("#summary-view");
const chatView = document.querySelector("#chat-view");
const stepTag = document.querySelector("#step-tag");
const questionTitle = document.querySelector("#question-title");
const questionDescription = document.querySelector("#question-description");
const choicesRoot = document.querySelector("#choices");
const reflectionInput = document.querySelector("#reflection-input");
const nextButton = document.querySelector("#next-button");
const profileCard = document.querySelector("#profile-card");
const sidebarProfile = document.querySelector("#sidebar-profile");
const enterChatButton = document.querySelector("#enter-chat-button");
const messagesRoot = document.querySelector("#messages");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");

function renderStep() {
  const step = onboardingSteps[state.stepIndex];
  const answer = state.answers[step.id];

  stepTag.textContent = `${String(state.stepIndex + 1).padStart(2, "0")} / 03`;
  questionTitle.textContent = step.title;
  questionDescription.textContent = step.description;
  reflectionInput.value = answer?.custom || "";
  choicesRoot.innerHTML = "";

  step.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card";

    if (answer?.choice?.title === choice.title) {
      button.classList.add("is-selected");
    }

    button.innerHTML = `<h3>${choice.title}</h3><p>${choice.body}</p>`;
    button.addEventListener("click", () => {
      state.answers[step.id] = {
        ...state.answers[step.id],
        choice,
        custom: reflectionInput.value.trim(),
      };
      renderStep();
    });
    choicesRoot.appendChild(button);
  });
}

function buildProfile() {
  const disconnect = state.answers.disconnect;
  const place = state.answers.place;
  const intention = state.answers.intention;

  const disconnectText =
    disconnect?.custom || disconnect?.choice?.body || "我想重新找回自己与周围世界的联系。";
  const placeText =
    place?.custom || `从${place?.choice?.title || "一个固定地点"}开始，慢慢和它建立关系。`;
  const intentionText =
    intention?.custom || intention?.choice?.body || "先恢复一点稳定、节律和感知力。";

  return {
    disconnect: disconnectText,
    place: placeText,
    intention: intentionText,
    ritual:
      "接下来 7 天，每天回到同一个地方待 3 分钟。先不求得到答案，只练习观察它、感受身体，并把注意力放回这段关系里。",
  };
}

function renderProfile(profile, root) {
  root.innerHTML = `
    <div class="profile-row">
      <span>你正在经历</span>
      <strong>${profile.disconnect}</strong>
    </div>
    <div class="profile-row">
      <span>你的关系起点</span>
      <strong>${profile.place}</strong>
    </div>
    <div class="profile-row">
      <span>你想恢复的能力</span>
      <strong>${profile.intention}</strong>
    </div>
    <div class="profile-row">
      <span>第一个练习</span>
      <strong>${profile.ritual}</strong>
    </div>
  `;
}

function switchView(activeView) {
  [onboardingView, summaryView, chatView].forEach((view) =>
    view.classList.toggle("active", view === activeView)
  );
}

function pushMessage(role, text) {
  state.messages.push({ role, text });
  renderMessages();
}

function renderMessages() {
  messagesRoot.innerHTML = "";
  state.messages.forEach((message) => {
    const article = document.createElement("article");
    article.className = `message ${message.role}`;
    article.innerHTML = `
      <p class="message-label">${message.role === "assistant" ? "Kogi" : "You"}</p>
      <p>${message.text}</p>
    `;
    messagesRoot.appendChild(article);
  });
  messagesRoot.scrollTop = messagesRoot.scrollHeight;
}

function createAssistantReply(input) {
  const lowerInput = input.toLowerCase();
  const profile = buildProfile();

  if (lowerInput.includes("静坐") || lowerInput.includes("3分钟")) {
    return `可以。现在先不要解释自己，也不要急着解决问题。\n\n第 1 分钟：看着你选定的地方，或者在脑海里想起它。只问一句，“它现在是什么状态？”\n第 2 分钟：把注意力放回身体，看看肩膀、喉咙、胸口、腹部有没有哪里在用力。\n第 3 分钟：心里说一句，“我先把今天最重的那部分，交给这个地方替我保管一会儿。”\n\n结束后，不要总结，只告诉我：你先注意到了什么。`;
  }

  if (lowerInput.includes("情绪") || lowerInput.includes("难受") || lowerInput.includes("烦")) {
    return `先不分析原因。Kogi 的方式会先处理“承载”和“关系”。\n\n你可以试着把现在最重的那个感受说成一句很具体的话，比如“胸口像压着石头”或者“脑子里一直在响”。\n然后回到你的起点：${profile.place}\n\n如果你愿意，接下来只做一件事：把这句话交给那个地方，不要立刻把它解决，先看看它接住了你什么。`;
  }

  if (lowerInput.includes("为什么") || lowerInput.includes("建议")) {
    return `我可以给建议，但在 Kogi 这套关系里，建议不是第一步。\n\n第一步是确认：你和什么失去连接了。刚才你的起点是“${profile.place}”。也许今天不需要更复杂的解释，你需要的是重新靠近一个具体地方，然后观察身体、环境和呼吸有没有一点变化。\n\n如果你愿意，我可以继续陪你把这个过程拆成一个今晚就能做的 5 分钟练习。`;
  }

  return `我听见了。\n\n按你刚才的进入画像，你现在更需要的是“${profile.intention}”。Kogi 的方式通常不会马上追问“为什么会这样”，而是先问：“此刻什么还能接住你？”\n\n你可以从“${profile.place}”开始。也可以继续跟我说：现在你身体里最明显的一个感觉是什么，周围又有什么声音、风、光线或气味？`;
}

nextButton.addEventListener("click", () => {
  const step = onboardingSteps[state.stepIndex];
  const existing = state.answers[step.id] || {};
  const custom = reflectionInput.value.trim();

  if (!existing.choice && !custom) {
    reflectionInput.focus();
    return;
  }

  state.answers[step.id] = { ...existing, custom };

  if (state.stepIndex < onboardingSteps.length - 1) {
    state.stepIndex += 1;
    renderStep();
    return;
  }

  const profile = buildProfile();
  renderProfile(profile, profileCard);
  renderProfile(profile, sidebarProfile);
  switchView(summaryView);
});

enterChatButton.addEventListener("click", () => {
  switchView(chatView);

  if (!state.messages.length) {
    const profile = buildProfile();
    pushMessage(
      "assistant",
      `欢迎进来。\n\n你给自己的起点是：${profile.place}\n你想先恢复的是：${profile.intention}\n\n这里不急着替你下结论。先把注意力带回身体，带回环境，带回你和一个具体地点之间那条还没断掉的线。`
    );
    pushMessage(
      "assistant",
      "你可以从这几个入口开始：\n1. 说说你现在身体里最明显的感觉\n2. 让我带你做一个 3 分钟地点练习\n3. 选一个地方，开始今天的“圣地练习”"
    );
  }
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const input = chatInput.value.trim();
  if (!input) {
    return;
  }

  pushMessage("user", input);
  chatInput.value = "";

  window.setTimeout(() => {
    pushMessage("assistant", createAssistantReply(input));
  }, 260);
});

renderStep();

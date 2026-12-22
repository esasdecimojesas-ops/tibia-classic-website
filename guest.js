const playButton = document.querySelector("#guest-play");
const statusBox = document.querySelector("#guest-status");

function showStatus(message, isError = false) {
  if (!statusBox) return;
  statusBox.textContent = message;
  statusBox.dataset.state = isError ? "error" : "info";
}

playButton?.addEventListener("click", async () => {
  const apiBase = (window.TIBIA_API_URL || "").replace(/\/$/, "");
  if (!apiBase) {
    showStatus("A API ainda não foi publicada. A página está pronta para a ligação, mas a entrada de convidados ainda não pode ser ativada.", true);
    return;
  }

  playButton.disabled = true;
  playButton.textContent = "A CRIAR PERSONAGEM...";
  showStatus("A contactar o servidor...");

  try {
    const response = await fetch(`${apiBase}/api/guest`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Não foi possível criar a sessão.");

    sessionStorage.setItem("tibiaGuestSession", data.sessionToken);
    showStatus(`Personagem ${data.character.name} criada! Nível ${data.character.level} · Equipa ${data.character.team}. O servidor de jogo ainda não está ligado, por isso ainda não podes entrar no mapa.`);
    playButton.textContent = "PERSONAGEM CRIADA";
  } catch (error) {
    showStatus(error.message || "Não foi possível contactar o servidor.", true);
    playButton.disabled = false;
    playButton.textContent = "TENTAR NOVAMENTE";
  }
});
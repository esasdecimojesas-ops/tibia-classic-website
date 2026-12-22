(function () {
  const clientUrl = (window.TIBIA_WEB_CLIENT_URL || "").trim();
  const wssUrl = (window.TIBIA_GAME_WSS_URL || "").trim();
  const stage = document.getElementById("client-stage");
  const engineState = document.getElementById("engine-state");
  const label = document.getElementById("connection-label");
  const dot = document.getElementById("connection-dot");
  const message = document.getElementById("client-message");

  function setStatus(text, color) {
    label.textContent = text;
    dot.style.background = color;
  }

  if (!clientUrl) {
    setStatus("CLIENTE WEB NÃO INSTALADO", "#9a7545");
    engineState.textContent = "MOTOR WEB EM FALTA";
    return;
  }

  // The actual OTClient Web build must be supplied as a separately audited,
  // compiled WebAssembly distribution. This page only hosts that build.
  const frame = document.createElement("iframe");
  frame.src = clientUrl;
  frame.title = "Cliente de jogo Tibia Classic";
  frame.allow = "fullscreen; gamepad";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.className = "client-iframe";
  frame.style.cssText = "width:100%;height:100%;min-height:500px;border:0;background:#080807";
  stage.replaceChildren(frame);
  engineState.textContent = "A CARREGAR MOTOR WEB";
  setStatus("MOTOR WEB CONFIGURADO", "#b28b51");

  if (!wssUrl || !wssUrl.startsWith("wss://")) {
    message.textContent = "O motor está configurado, mas falta definir um endereço WSS seguro para o servidor.";
  } else {
    message.textContent = "Motor carregado. A ligação ao jogo depende da configuração interna do cliente e do servidor.";
  }
})();
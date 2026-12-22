(function () {
  const label = document.getElementById("connection-label");
  const dot = document.getElementById("connection-dot");
  const engineState = document.getElementById("engine-state");
  const message = document.getElementById("client-message");
  const configuredServer = (window.TIBIA_GAME_WSS_URL || "").trim();

  // The actual WebAssembly renderer is hosted by OTArchive's modular client.
  // We do not pretend the game is connected until a real TFS/WSS endpoint exists.
  engineState.textContent = "OTCLIENT REDEMPTION WEB";
  if (configuredServer.startsWith("wss://")) {
    label.textContent = "ENDPOINT WSS CONFIGURADO";
    dot.style.background = "#b28b51";
    message.textContent = "O endereço WSS está configurado. Ainda é necessário carregar o pacote OTClient correto e validar o login no TFS.";
  } else {
    label.textContent = "CLIENTE WEB DISPONÍVEL";
    dot.style.background = "#b28b51";
  }
})();
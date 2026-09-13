<script>
  let producedMessage = $state(null);
  let consumedMessage = $state(null);
  let loadingProduce = $state(false);
  let loadingConsume = $state(false);
  let error = $state("");

  const sendMessage = async () => {
    loadingProduce = true;
    error = "";

    try {
      const response = await fetch("http://localhost:3000/produce");

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();

      console.log("Message sent:", data.message);
      producedMessage = data.message;
    } catch (err) {
      console.error("Failed to send message:", err);
      error = err.message;
    } finally {
      loadingProduce = false;
    }
  };

  const consumeMessage = async () => {
    loadingConsume = true;
    error = "";

    try {
      const response = await fetch("http://localhost:3000/consume");

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();

      console.log("Message consumed:", data.message);
      consumedMessage = data.message;
    } catch (err) {
      console.error("Failed to consume message:", err);
      error = err.message;
    } finally {
      loadingConsume = false;
    }
  };
</script>
<div class="page">
  <div class="container">

    <!-- Header -->
    <header class="header">
      <div>
        <div class="eyebrow">AWS SQS DEMO</div>
        <h1>Message Queue</h1>
        <p>Producer → SQS → Consumer</p>
      </div>

      <div class="status">
        <span class="status-dot"></span>
        Connected
      </div>
    </header>

    <!-- Actions -->
    <section class="actions">
      <button
        class="action-card produce"
        onclick={sendMessage}
        disabled={loadingProduce}
      >
        <div class="icon">↑</div>

        <div class="action-content">
          <span class="label">PRODUCER</span>
          <strong>{loadingProduce ? "Sending..." : "Send Message"}</strong>
          <small>Send a message to SQS</small>
        </div>

        <span class="arrow">→</span>
      </button>

      <button
        class="action-card consume"
        onclick={consumeMessage}
        disabled={loadingConsume}
      >
        <div class="icon">↓</div>

        <div class="action-content">
          <span class="label">CONSUMER</span>
          <strong>{loadingConsume ? "Receiving..." : "Consume Message"}</strong>
          <small>Receive a message from SQS</small>
        </div>

        <span class="arrow">→</span>
      </button>
    </section>

    {#if error}
      <div class="error">
        <span>!</span>
        {error}
      </div>
    {/if}

    <!-- Messages -->
    <section class="messages">

      <!-- Produced -->
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <span class="badge blue">↑</span>
            <div>
              <h2>Produced</h2>
              <p>Response from /produce</p>
            </div>
          </div>

          {#if producedMessage}
            <span class="pill success">SUCCESS</span>
          {/if}
        </div>

        {#if producedMessage}
          <div class="message-body">

            <div class="field">
              <span>Message ID</span>
              <code>{producedMessage.MessageId}</code>
            </div>

            {#if producedMessage.MD5OfMessageBody}
              <div class="field">
                <span>MD5</span>
                <code>{producedMessage.MD5OfMessageBody}</code>
              </div>
            {/if}

            <div class="json">
              <div class="json-header">SQS Response</div>
              <pre>{JSON.stringify(producedMessage, null, 2)}</pre>
            </div>

          </div>
        {:else}
          <div class="empty">
            <div class="empty-icon">↑</div>
            <p>No message produced yet</p>
            <span>Click "Send Message" to publish one.</span>
          </div>
        {/if}
      </div>

      <!-- Consumed -->
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">
            <span class="badge purple">↓</span>
            <div>
              <h2>Consumed</h2>
              <p>Response from /consume</p>
            </div>
          </div>

          {#if consumedMessage}
            <span class="pill success">RECEIVED</span>
          {/if}
        </div>

        {#if consumedMessage}
          <div class="message-body">

            <div class="field">
              <span>Message ID</span>
              <code>{consumedMessage.messageId}</code>
            </div>

            {#if consumedMessage.body}
              <div class="payload">
                <div class="payload-header">
                  <span>MESSAGE BODY</span>
                  <span class="event-type">
                    {consumedMessage.body.type}
                  </span>
                </div>

                <div class="user-info">
                  <div class="user-row">
                    <span>User ID</span>
                    <strong>{consumedMessage.body.userId}</strong>
                  </div>

                  <div class="user-row">
                    <span>Name</span>
                    <strong>{consumedMessage.body.name}</strong>
                  </div>
                </div>
              </div>
            {/if}

            <div class="json">
              <div class="json-header">Raw Response</div>
              <pre>{JSON.stringify(consumedMessage, null, 2)}</pre>
            </div>

          </div>
        {:else}
          <div class="empty">
            <div class="empty-icon">↓</div>
            <p>No message consumed yet</p>
            <span>Click "Consume Message" to receive one.</span>
          </div>
        {/if}
      </div>

    </section>

  </div>
</div>

<style>
  :global(*) {
    box-sizing: border-box;
  }

  :global(body) {
    margin: 0;
    font-family:
      Inter,
      ui-sans-serif,
      system-ui,
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      sans-serif;
    background: #f5f7fb;
    color: #111827;
  }

  .page {
    min-height: 100vh;
    padding: 48px 24px;
  }

  .container {
    width: min(1100px, 100%);
    margin: 0 auto;
  }

  /* Header */

  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 36px;
  }

  .eyebrow {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: #6366f1;
    margin-bottom: 8px;
  }

  h1 {
    margin: 0;
    font-size: 38px;
    letter-spacing: -0.04em;
  }

  .header p {
    margin: 8px 0 0;
    color: #6b7280;
    font-size: 15px;
  }

  .status {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 9px 14px;
    border: 1px solid #e5e7eb;
    border-radius: 999px;
    background: white;
    font-size: 13px;
    font-weight: 600;
    color: #374151;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 0 4px #dcfce7;
  }

  /* Action cards */

  .actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 24px;
  }

  .action-card {
    border: 1px solid #e5e7eb;
    background: white;
    border-radius: 18px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 16px;
    text-align: left;
    cursor: pointer;
    transition: 0.2s ease;
    box-shadow: 0 4px 15px rgba(15, 23, 42, 0.04);
  }

  .action-card:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  }

  .action-card:disabled {
    opacity: 0.65;
    cursor: wait;
  }

  .icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    border-radius: 14px;
    font-size: 24px;
    font-weight: 700;
  }

  .produce .icon {
    background: #eef2ff;
    color: #4f46e5;
  }

  .consume .icon {
    background: #f5f3ff;
    color: #7c3aed;
  }

  .action-content {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #9ca3af;
  }

  .action-content strong {
    font-size: 16px;
  }

  .action-content small {
    color: #9ca3af;
    font-size: 13px;
  }

  .arrow {
    margin-left: auto;
    font-size: 20px;
    color: #9ca3af;
  }

  /* Error */

  .error {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 16px;
    margin-bottom: 24px;
    border-radius: 12px;
    background: #fef2f2;
    color: #b91c1c;
    border: 1px solid #fecaca;
    font-size: 14px;
  }

  .error span {
    width: 22px;
    height: 22px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: #fee2e2;
    font-weight: 700;
  }

  /* Panels */

  .messages {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  .panel {
    min-width: 0;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(15, 23, 42, 0.04);
  }

  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    border-bottom: 1px solid #f0f1f3;
  }

  .panel-title {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .badge {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    font-weight: 700;
  }

  .badge.blue {
    background: #eef2ff;
    color: #4f46e5;
  }

  .badge.purple {
    background: #f5f3ff;
    color: #7c3aed;
  }

  .panel h2 {
    margin: 0;
    font-size: 15px;
  }

  .panel-title p {
    margin: 3px 0 0;
    color: #9ca3af;
    font-size: 12px;
  }

  .pill {
    padding: 5px 8px;
    border-radius: 999px;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.08em;
  }

  .pill.success {
    background: #ecfdf5;
    color: #059669;
  }

  .message-body {
    padding: 20px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 16px;
  }

  .field > span {
    color: #9ca3af;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  code {
    display: block;
    padding: 10px 12px;
    background: #f8fafc;
    border: 1px solid #eef0f3;
    border-radius: 8px;
    color: #374151;
    font-size: 11px;
    word-break: break-all;
  }

  .json {
    margin-top: 20px;
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    overflow: hidden;
  }

  .json-header {
    padding: 8px 12px;
    background: #f8fafc;
    border-bottom: 1px solid #e5e7eb;
    color: #9ca3af;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.08em;
  }

  pre {
    margin: 0;
    padding: 14px;
    overflow-x: auto;
    background: #0f172a;
    color: #cbd5e1;
    font-family: "SFMono-Regular", Consolas, monospace;
    font-size: 11px;
    line-height: 1.6;
  }

  /* Payload */

  .payload {
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    overflow: hidden;
  }

  .payload-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 12px;
    background: #fafafa;
    border-bottom: 1px solid #e5e7eb;
  }

  .payload-header > span:first-child {
    color: #9ca3af;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.08em;
  }

  .event-type {
    padding: 4px 7px;
    border-radius: 6px;
    background: #ede9fe;
    color: #7c3aed;
    font-size: 9px;
    font-weight: 800;
  }

  .user-info {
    padding: 6px 12px;
  }

  .user-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #f3f4f6;
  }

  .user-row:last-child {
    border-bottom: none;
  }

  .user-row span {
    color: #9ca3af;
    font-size: 13px;
  }

  .user-row strong {
    font-size: 14px;
  }

  /* Empty */

  .empty {
    min-height: 250px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 30px;
  }

  .empty-icon {
    width: 52px;
    height: 52px;
    display: grid;
    place-items: center;
    margin-bottom: 14px;
    border-radius: 14px;
    background: #f8fafc;
    color: #cbd5e1;
    font-size: 22px;
    font-weight: 700;
  }

  .empty p {
    margin: 0 0 5px;
    font-size: 14px;
    font-weight: 600;
    color: #4b5563;
  }

  .empty span {
    color: #9ca3af;
    font-size: 12px;
  }

  @media (max-width: 700px) {
    .page {
      padding: 28px 16px;
    }

    .header {
      flex-direction: column;
      gap: 18px;
    }

    h1 {
      font-size: 30px;
    }

    .actions,
    .messages {
      grid-template-columns: 1fr;
    }
  }
</style>


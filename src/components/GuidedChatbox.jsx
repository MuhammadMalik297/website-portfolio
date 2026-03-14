import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { chatNodes, chatRoot } from "../data/chatFlow";

function buildBreadcrumb(pathIds) {
  if (!pathIds.length) return null;
  const labels = pathIds
    .map((id) => {
      if (id === "root") return "Home";
      const node = chatNodes[id];
      return node ? node.title : null;
    })
    .filter(Boolean);
  if (!labels.length) return null;
  return labels.join(" › ");
}

export default function GuidedChatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [path, setPath] = useState(["root"]);
  const [messages, setMessages] = useState(() => [
    {
      id: "welcome",
      from: "assistant",
      text: chatRoot.message,
    },
  ]);

  const currentId = path[path.length - 1];
  const currentNode = currentId === "root" ? chatRoot : chatNodes[currentId];

  const visibleOptions = useMemo(() => {
    if (!currentNode) return [];
    return (currentNode.children || [])
      .map((id) => chatNodes[id] || (id === "root" ? chatRoot : null))
      .filter(Boolean);
  }, [currentNode]);

  function openPanel() {
    setIsOpen(true);
  }

  function closePanel() {
    setIsOpen(false);
  }

  function goHome() {
    setPath(["root"]);
    setMessages([
      {
        id: "welcome",
        from: "assistant",
        text: chatRoot.message,
      },
    ]);
  }

  function goBack() {
    if (path.length <= 1) return;
    const nextPath = path.slice(0, -1);
    setPath(nextPath);
  }

  function handleSelectOption(option) {
    const targetId = option.goTo || option.id;

    // Ignore back helper nodes that only navigate
    if (!option.message && option.goTo) {
      setPath((prev) => {
        const base = prev.includes(option.goTo) ? prev.slice(0, prev.indexOf(option.goTo) + 1) : [option.goTo];
        return base;
      });
      return;
    }

    setMessages((prev) => [
      ...prev,
      { id: `user-${targetId}-${prev.length}`, from: "user", text: option.title },
      { id: `bot-${targetId}-${prev.length}`, from: "assistant", text: option.message },
    ]);

    setPath((prev) => {
      if (targetId === "root") return ["root"];
      return [...prev, targetId];
    });
  }

  const breadcrumbs = buildBreadcrumb(path);

  return (
    <>
      <button
        type="button"
        className="guided-chat-launcher"
        onClick={openPanel}
        aria-label="Open guided portfolio assistant"
      >
        <span className="guided-chat-launcher-glow" />
        <span className="guided-chat-launcher-label">Ask Muhammad</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="guided-chat-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="guided-chat-panel premium-card"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.26, ease: "easeOut" }}
            >
              <header className="guided-chat-header">
                <div className="guided-chat-title-block">
                  <p className="guided-chat-kicker">Portfolio concierge</p>
                  <h2>Guided assistant for Muhammad&apos;s work</h2>
                  {breadcrumbs && <p className="guided-chat-breadcrumbs">{breadcrumbs}</p>}
                </div>
                <button
                  type="button"
                  className="guided-chat-close"
                  onClick={closePanel}
                  aria-label="Close assistant"
                >
                  ✕
                </button>
              </header>

              <div className="guided-chat-body">
                <div className="guided-chat-messages" role="log" aria-live="polite">
                  <AnimatePresence initial={false}>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        className={`guided-chat-message guided-chat-message--${message.from}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                      >
                        <span className="guided-chat-message-label">
                          {message.from === "assistant" ? "Assistant" : "You"}
                        </span>
                        <p className="guided-chat-message-text">{message.text}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="guided-chat-choices">
                  <p className="guided-chat-choices-label">
                    {currentId === "root" ? "Choose a path to explore:" : "Choose what to see next:"}
                  </p>
                  <div className="guided-chat-choices-grid">
                    {visibleOptions.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        className="guided-chat-choice-chip"
                        onClick={() => handleSelectOption(option)}
                      >
                        {option.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <footer className="guided-chat-footer">
                <div className="guided-chat-footer-left">
                  <button
                    type="button"
                    className="guided-chat-control guided-chat-control--subtle"
                    onClick={goBack}
                    disabled={path.length <= 1}
                  >
                    ◀ Back
                  </button>
                  <button
                    type="button"
                    className="guided-chat-control guided-chat-control--subtle"
                    onClick={goHome}
                    disabled={currentId === "root"}
                  >
                    Home
                  </button>
                </div>
                <p className="guided-chat-footer-copy">
                  This guided assistant uses predefined answers based on Muhammad&apos;s real profile and work.
                </p>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


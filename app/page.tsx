'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import StudyPlanCard, {
  type StudyPlanOutput,
} from './components/StudyPlanCard';

const starterPrompts = [
  {
    title: 'Explain a concept',
    prompt:
      'Explain object-oriented programming in simple terms with practical examples.',
  },
  {
    title: 'Create revision notes',
    prompt:
      'Create concise revision notes about database normalization.',
  },
  {
    title: 'Generate a quiz',
    prompt:
      'Create a five-question multiple-choice quiz about JavaScript fundamentals. Do not provide the answers yet.',
  },
  {
    title: 'Make a study plan',
    prompt:
      'Create a seven-day study plan for JavaScript, databases, and networking. I can study for three hours per day using 50-minute sessions.',
  },
];

export default function Home() {
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: '/api/chat',
      }),
    [],
  );

  const {
    messages,
    sendMessage,
    status,
    error,
    stop,
    regenerate,
    setMessages,
    clearError,
  } = useChat({
    transport,
  });

  const isBusy =
    status === 'submitted' || status === 'streaming';

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [messages, status]);

  async function submitMessage(text: string) {
    const cleanMessage = text.trim();

    if (!cleanMessage || isBusy) {
      return;
    }

    clearError();
    setInput('');

    await sendMessage({
      text: cleanMessage,
    });
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    void submitMessage(input);
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLTextAreaElement>,
  ) {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      void submitMessage(input);
    }
  }

  function clearConversation() {
    setMessages([]);
    setInput('');
    clearError();
  }

  const statusLabel =
    status === 'submitted'
      ? 'Connecting'
      : status === 'streaming'
        ? 'Generating'
        : status === 'error'
          ? 'Error'
          : 'Ready';

  return (
    <main className="min-h-[100dvh] bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-[100dvh] max-w-6xl flex-col px-4 py-4 sm:px-6 sm:py-6">
        <section className="flex min-h-[calc(100dvh-2rem)] flex-1 flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/30 sm:min-h-[calc(100dvh-3rem)]">
          {/* Header */}
          <header className="flex items-center justify-between border-b border-slate-800 px-4 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500 text-lg font-bold text-white shadow-lg shadow-indigo-500/20">
                S
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-semibold text-white">
                    StudyMate AI
                  </h1>

                  <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                    AI SDK
                  </span>
                </div>

                <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status === 'error'
                        ? 'bg-red-400'
                        : isBusy
                          ? 'animate-pulse bg-amber-400'
                          : 'bg-emerald-400'
                    }`}
                  />

                  {statusLabel}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {messages.length > 0 &&
                status === 'ready' && (
                  <button
                    type="button"
                    onClick={() => void regenerate()}
                    className="hidden rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white sm:block"
                  >
                    Regenerate
                  </button>
                )}

              <button
                type="button"
                onClick={clearConversation}
                disabled={
                  messages.length === 0 || isBusy
                }
                className="rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Clear chat
              </button>
            </div>
          </header>

          {/* Chat area */}
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto flex w-full max-w-4xl flex-col px-4 py-8 sm:px-6">
              {messages.length === 0 ? (
                <section className="flex min-h-[55vh] flex-col items-center justify-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl border border-indigo-400/20 bg-indigo-500/10 text-2xl font-bold text-indigo-300">
                    S
                  </div>

                  <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
                    What would you like to study?
                  </h2>

                  <p className="mt-3 max-w-2xl text-center text-sm leading-6 text-slate-400 sm:text-base">
                    Ask for explanations, summaries,
                    revision notes, quizzes, examples, or
                    a personalized study plan.
                  </p>

                  <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                    {starterPrompts.map(item => (
                      <button
                        key={item.title}
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          void submitMessage(item.prompt)
                        }
                        className="group rounded-2xl border border-slate-700 bg-slate-800/60 p-4 text-left transition hover:-translate-y-0.5 hover:border-indigo-400/50 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <span className="block text-sm font-semibold text-white">
                          {item.title}
                        </span>

                        <span className="mt-2 block text-sm leading-5 text-slate-400 group-hover:text-slate-300">
                          {item.prompt}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              ) : (
                <div className="space-y-6">
                  {messages.map(message => {
                    const isUser =
                      message.role === 'user';

                    return (
                      <article
                        key={message.id}
                        className={`flex gap-3 ${
                          isUser
                            ? 'justify-end'
                            : 'justify-start'
                        }`}
                      >
                        {!isUser && (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-sm font-bold text-white">
                            S
                          </div>
                        )}

                        <div
                          className={
                            isUser
                              ? 'max-w-[85%] items-end sm:max-w-[75%]'
                              : 'max-w-[95%] items-start sm:max-w-[88%]'
                          }
                        >
                          <p
                            className={`mb-1.5 text-xs font-medium ${
                              isUser
                                ? 'text-right text-slate-400'
                                : 'text-indigo-300'
                            }`}
                          >
                            {isUser
                              ? 'You'
                              : 'StudyMate'}
                          </p>

                          <div
                            className={`rounded-2xl px-4 py-3 text-sm leading-7 sm:text-[15px] ${
                              isUser
                                ? 'rounded-br-md bg-indigo-500 text-white'
                                : 'rounded-bl-md border border-slate-700 bg-slate-800 text-slate-200'
                            }`}
                          >
                            {message.parts.map(
                              (part, index) => {
                                const partKey = `${message.id}-${index}`;

                                if (
                                  part.type === 'text'
                                ) {
                                  if (!part.text) {
                                    return null;
                                  }

                                  return (
                                    <div
                                      key={partKey}
                                      className="whitespace-pre-wrap"
                                    >
                                      {part.text}
                                    </div>
                                  );
                                }

                                if (
                                  part.type ===
                                  'tool-calculateStudyPlan'
                                ) {
                                  switch (part.state) {
                                    case 'input-streaming':
                                      return (
                                        <div
                                          key={
                                            part.toolCallId ??
                                            partKey
                                          }
                                          className="mt-3 rounded-xl border border-indigo-400/20 bg-indigo-500/5 px-4 py-3 text-sm text-indigo-200"
                                        >
                                          Receiving
                                          study-plan
                                          details...
                                        </div>
                                      );

                                    case 'input-available':
                                      return (
                                        <div
                                          key={
                                            part.toolCallId ??
                                            partKey
                                          }
                                          className="mt-3 flex items-center gap-3 rounded-xl border border-indigo-400/20 bg-indigo-500/5 px-4 py-3 text-sm text-indigo-200"
                                        >
                                          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-indigo-400" />

                                          Calculating your
                                          personalized study
                                          plan...
                                        </div>
                                      );

                                    case 'output-available':
                                      return (
                                        <StudyPlanCard
                                          key={
                                            part.toolCallId ??
                                            partKey
                                          }
                                          plan={
                                            part.output as StudyPlanOutput
                                          }
                                        />
                                      );

                                    case 'output-error':
                                      return (
                                        <div
                                          key={
                                            part.toolCallId ??
                                            partKey
                                          }
                                          className="mt-3 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                                        >
                                          <p className="font-semibold">
                                            Study-plan tool
                                            failed
                                          </p>

                                          <p className="mt-1">
                                            {part.errorText ||
                                              'The schedule could not be calculated.'}
                                          </p>
                                        </div>
                                      );

                                    default:
                                      return null;
                                  }
                                }

                                if (
                                  part.type ===
                                  'step-start'
                                ) {
                                  return null;
                                }

                                return null;
                              },
                            )}
                          </div>
                        </div>

                        {isUser && (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-700 text-sm font-bold text-slate-200">
                            Y
                          </div>
                        )}
                      </article>
                    );
                  })}

                  {status === 'submitted' && (
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500 text-sm font-bold text-white">
                        S
                      </div>

                      <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-slate-700 bg-slate-800 px-4 py-4">
                        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                      </div>
                    </div>
                  )}

                  <div ref={bottomRef} />
                </div>
              )}
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mx-auto w-full max-w-4xl px-4 pb-3 sm:px-6">
              <div className="flex items-start justify-between gap-4 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                <div>
                  <p className="font-semibold">
                    Message could not be sent
                  </p>

                  <p className="mt-1 text-red-300">
                    {error.message ||
                      'Please check your connection and try again.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={clearError}
                  className="font-medium text-red-200 hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* Message composer */}
          <footer className="border-t border-slate-800 bg-slate-900/95 px-4 py-4 sm:px-6">
            <form
              onSubmit={handleSubmit}
              className="mx-auto w-full max-w-4xl"
            >
              <div className="flex items-end gap-3 rounded-2xl border border-slate-700 bg-slate-800 p-2 transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-400/10">
                <textarea
                  value={input}
                  onChange={event =>
                    setInput(event.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  disabled={isBusy}
                  rows={1}
                  maxLength={4000}
                  placeholder="Ask StudyMate anything..."
                  aria-label="Chat message"
                  className="max-h-36 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-sm leading-6 text-white outline-none placeholder:text-slate-500 disabled:cursor-not-allowed"
                />

                {isBusy ? (
                  <button
                    type="button"
                    onClick={stop}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500 font-bold text-white transition hover:bg-red-400"
                    aria-label="Stop generating"
                    title="Stop generating"
                  >
                    ■
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-xl font-bold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-500"
                    aria-label="Send message"
                    title="Send message"
                  >
                    ↑
                  </button>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between gap-3 px-1 text-[11px] text-slate-500">
                <span>
                  Press Enter to send. Use Shift +
                  Enter for a new line.
                </span>

                <span>{input.length}/4000</span>
              </div>
            </form>
          </footer>
        </section>

        <p className="mt-3 text-center text-xs text-slate-600">
          StudyMate can make mistakes. Verify
          important academic information.
        </p>
      </div>
    </main>
  );
}
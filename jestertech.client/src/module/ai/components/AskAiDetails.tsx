import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Button from "../../../components/ui/Button";
import "../styles/ai.css";
import { faArrowRight, faSpinner, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { useParams } from "react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAskAi, useAskAiCompare, useAskAiGeneral, useAskAiPurchases } from "../hooks/useAiQueries";
import Loading from "../../../utils/Loading";
import { faRobot } from "@fortawesome/free-solid-svg-icons/faRobot";
import type { IAskAiDetailsProps } from "../sdk/IAi";
import { faBars } from "@fortawesome/free-solid-svg-icons/faBars";


function AskAiDetails({ mode, setDisplay, ids }: IAskAiDetailsProps) {
    const [question, setQuestion] = useState<string>("");
    const [response, setResponse] = useState<string>("");
    const [displaySettings, setDisplaySettings] = useState<boolean>(false);
    const [preference, setPreference] = useState<"Short answer!" | "Detailed answer!">("Short answer!");
    const { id } = useParams();
    const { mutateAsync: askDetails, isPending } = useAskAi();
    const { mutateAsync: askGeneral, isPending: pendingGeneral } = useAskAiGeneral();
    const { mutateAsync: askPurchases, isPending: pendingPurchases } = useAskAiPurchases();
    const { mutateAsync: askCompare, isPending: pendingCompare } = useAskAiCompare();

    const handleAiQuestion = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setResponse("");
        setDisplaySettings(false);
        if (mode === "details") {
            if (!id || isPending || question === "") return;
            if (question.length > 250) {
                setResponse("Question is too long. Please keep it under 250 characters.");
                return;
            }
            await askDetails(
                { productId: Number(id), userQuestion: question, preference },
                {
                    onSuccess: (data) => {
                        if (data && data.answer) {
                            setResponse(data.answer);
                            setQuestion("");

                        }
                    },
                    onError: () => {
                        setResponse("No answer as of this moment. Try later!");
                    }
                }
            );
        } else if (mode === "general") {
            if (pendingGeneral || question === "") return;

            await askGeneral(
                { userQuestion: question, preference },
                {
                    onSuccess: (data) => {
                        if (data && data.answer) {
                            setResponse(data.answer);
                            setQuestion("");
                        }
                    },
                    onError: () => {
                        setResponse("No answer as of this moment. Try later!");
                    }
                }
            );
        } else if (mode === "purchases") {
            if (pendingPurchases || question === "") return;
            await askPurchases(
                { userQuestion: question, preference },
                {
                    onSuccess: (data) => {
                        if (data && data.answer) {
                            setResponse(data.answer);
                            setQuestion("");
                        }
                    },
                    onError: () => {
                        setResponse("No answer as of this moment. Try later!");
                    }
                }
            );
        } else if (mode === "compare") {
            if (pendingCompare || question === "") return;
            await askCompare(
                { productIds: ids, userQuestion: question, preference },
                {
                    onSuccess: (data) => {
                        if (data && data.answer) {
                            setResponse(data.answer);
                            setQuestion("");
                        }
                    },
                    onError: () => {
                        setResponse("No answer as of this moment. Try later!");
                    }
                }
            );
        }
        else {
            return;
        }
    }



    return (
        <div className={`ai-container tech-theme ${mode}`}>
            <div className="ai-card-header">
                <div className="ai-brand-info">
                    <span className="ai-pulse-dot"></span>
                    <FontAwesomeIcon icon={faRobot} />
                    <span>JesterTech AI</span>
                </div>
                <FontAwesomeIcon
                    icon={faXmark}
                    className="ri-close-line closeAi"
                    onClick={() => setDisplay()}
                />
            </div>

            <div className="ai-response ai-response-markdown">
                {
                    isPending || pendingGeneral || pendingCompare || pendingPurchases ? <Loading /> :
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                                table: ({ children }) => (
                                    <div className="ai-table-wrapper">
                                        <table>{children}</table>
                                    </div>
                                ),
                            }}
                        >
                            {response.trim() === "" ? "Ask anything about product's specifications!" : response.replace(/<br\s*\/?>/gi, "\n")}
                        </ReactMarkdown>
                }
                <p className="ai-icon">
                    <FontAwesomeIcon icon={faRobot} />
                </p>
            </div>

            <form className="ai-form" onSubmit={handleAiQuestion}>
                <Button
                    type="button"
                    className="toggleAiPreference"
                    onClick={() => setDisplaySettings(e => !e)}
                >
                    <FontAwesomeIcon icon={faBars} />
                </Button>
                {
                    displaySettings && (
                        <div className="ai-settings">
                            <span className="ai-settings-label-title">Preference</span>
                            <label htmlFor="short-answer">
                                Short answer!
                                <input type="radio"
                                    name="preference"
                                    id="short-answer"
                                    value="Short answer!"
                                    checked={preference === "Short answer!"}
                                    onChange={() => setPreference("Short answer!")} />
                            </label>
                            <label htmlFor="detailed-answer">
                                Detailed answer!
                                <input type="radio"
                                    name="preference"
                                    id="detailed-answer"
                                    value="Detailed answer!"
                                    checked={preference === "Detailed answer!"}
                                    onChange={() => setPreference("Detailed answer!")} />
                            </label>
                        </div>
                    )
                }
                <input
                    required
                    placeholder={isPending || pendingGeneral || pendingCompare || pendingPurchases ? "Waiting for AI..." : "Feel free to ask AI!"}
                    type="text"
                    disabled={isPending || pendingGeneral || pendingCompare || pendingPurchases}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                />
                <Button
                    className="aiSubmitBtn"
                    type="submit"
                >
                    <FontAwesomeIcon icon={isPending || pendingCompare || pendingGeneral || pendingPurchases ? faSpinner : faArrowRight} spin={isPending} />
                </Button>
            </form>
        </div>
    );
}

export default AskAiDetails;
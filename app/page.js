'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Clock, CheckCircle, XCircle, RotateCcw, ArrowLeft, ArrowRight } from 'lucide-react'

// Question data structure
const questionsData = {
  easy: [
    {
      id: 1,
      question: "What is a prompt in the context of AI?",
      options: ["A computer program", "An instruction or input given to an AI model", "A type of algorithm", "A data structure"],
      correct: 1
    },
    {
      id: 2,
      question: "Which of the following is a key principle of effective prompting?",
      options: ["Being vague and ambiguous", "Being clear and specific", "Using complex technical jargon", "Writing very long prompts"],
      correct: 1
    },
    {
      id: 3,
      question: "What does 'zero-shot prompting' mean?",
      options: ["Using no examples in the prompt", "Taking a screenshot", "Using zero words", "Deleting the prompt"],
      correct: 0
    },
    {
      id: 4,
      question: "What is 'few-shot prompting'?",
      options: ["Using many examples", "Using a few examples to guide the AI", "Using no examples", "Taking photos"],
      correct: 1
    },
    {
      id: 5,
      question: "Which component is essential in a well-structured prompt?",
      options: ["Complex vocabulary", "Clear context and instructions", "Multiple languages", "Random numbers"],
      correct: 1
    },
    {
      id: 6,
      question: "What is the purpose of prompt engineering?",
      options: ["To confuse AI models", "To optimize AI model responses through better input design", "To delete prompts", "To create new AI models"],
      correct: 1
    },
    {
      id: 7,
      question: "What should you avoid in prompt writing?",
      options: ["Clear instructions", "Specific examples", "Ambiguous language", "Proper formatting"],
      correct: 2
    },
    {
      id: 8,
      question: "What is a 'system prompt'?",
      options: ["A computer error", "An initial instruction that sets behavior for the AI", "A user question", "A programming language"],
      correct: 1
    },
    {
      id: 9,
      question: "Why is context important in prompting?",
      options: ["It's not important", "It helps the AI understand the task better", "It makes prompts longer", "It confuses the AI"],
      correct: 1
    },
    {
      id: 10,
      question: "What is 'prompt injection'?",
      options: ["A medical procedure", "A security vulnerability where malicious prompts override intended behavior", "A good practice", "A prompt improvement technique"],
      correct: 1
    },
    {
      id: 11,
      question: "What does 'temperature' control in AI models?",
      options: ["The physical heat of the computer", "The randomness/creativity of responses", "The speed of processing", "The color of output text"],
      correct: 1
    },
    {
      id: 12,
      question: "What is a 'chain of thought' prompting?",
      options: ["Linking multiple AI models", "Asking the AI to show its reasoning step by step", "Creating a thought bubble", "Thinking in chains"],
      correct: 1
    },
    {
      id: 13,
      question: "Which format is often effective for task-specific prompts?",
      options: ["Random format", "Role-Task-Format structure", "Only questions", "Only statements"],
      correct: 1
    },
    {
      id: 14,
      question: "What is 'hallucination' in AI context?",
      options: ["A visual effect", "When AI generates false or made-up information", "A good response", "A type of prompt"],
      correct: 1
    },
    {
      id: 15,
      question: "How can you make prompts more effective?",
      options: ["Make them as short as possible", "Be specific and provide clear context", "Use only uppercase letters", "Include random symbols"],
      correct: 1
    },
    {
      id: 16,
      question: "What is the benefit of using examples in prompts?",
      options: ["They waste space", "They help demonstrate the desired output format", "They confuse the AI", "They are not useful"],
      correct: 1
    },
    {
      id: 17,
      question: "What should you do if an AI gives an unsatisfactory response?",
      options: ["Give up immediately", "Refine and iterate on the prompt", "Use the same prompt repeatedly", "Switch to a different topic"],
      correct: 1
    },
    {
      id: 18,
      question: "What is 'prompt chaining'?",
      options: ["Using multiple prompts in sequence", "Tying prompts together physically", "A type of jewelry", "A programming loop"],
      correct: 0
    },
    {
      id: 19,
      question: "Which of these is a good practice for prompt writing?",
      options: ["Being verbose and unclear", "Testing and iterating prompts", "Using only one word", "Ignoring the output"],
      correct: 1
    },
    {
      id: 20,
      question: "What does 'token limit' refer to?",
      options: ["A cryptocurrency limit", "The maximum number of words/characters an AI can process", "A physical token", "A time limit"],
      correct: 1
    },
    {
      id: 21,
      question: "What is the purpose of delimiter tokens in prompts?",
      options: ["To delete content", "To separate different sections of the prompt clearly", "To add colors", "To create spaces"],
      correct: 1
    },
    {
      id: 22,
      question: "How should you handle sensitive information in prompts?",
      options: ["Include all personal details", "Be cautious and avoid sharing sensitive data", "Share everything openly", "Ignore privacy concerns"],
      correct: 1
    },
    {
      id: 23,
      question: "What is 'meta-prompting'?",
      options: ["Using prompts about prompting", "A type of metal", "Deleting prompts", "Copying prompts"],
      correct: 0
    },
    {
      id: 24,
      question: "Why is prompt testing important?",
      options: ["It's not important", "To ensure prompts work as intended across different scenarios", "To waste time", "To make prompts longer"],
      correct: 1
    },
    {
      id: 25,
      question: "What is a 'negative prompt'?",
      options: ["A sad prompt", "Instructions about what NOT to include in the output", "A mathematical operation", "A deleted prompt"],
      correct: 1
    },
    {
      id: 26,
      question: "How can you improve prompt consistency?",
      options: ["Change prompts randomly", "Use standardized formats and structures", "Make each prompt completely different", "Ignore consistency"],
      correct: 1
    },
    {
      id: 27,
      question: "What role does feedback play in prompt engineering?",
      options: ["No role at all", "It helps refine and improve prompts", "It makes prompts worse", "It's only for decoration"],
      correct: 1
    },
    {
      id: 28,
      question: "What is 'prompt optimization'?",
      options: ["Making prompts worse", "Improving prompts for better performance", "Deleting prompts", "Copying prompts"],
      correct: 1
    },
    {
      id: 29,
      question: "Which element helps set the AI's behavior and personality?",
      options: ["Random text", "Role definition in the prompt", "Question marks", "Numbers only"],
      correct: 1
    },
    {
      id: 30,
      question: "What is important when writing prompts for creative tasks?",
      options: ["Being extremely restrictive", "Providing clear creative direction while allowing flexibility", "Using only technical terms", "Avoiding any guidance"],
      correct: 1
    },
    {
      id: 31,
      question: "How should you structure a complex prompt?",
      options: ["Put everything in one long sentence", "Break it into clear sections with headers", "Use no structure at all", "Write everything backwards"],
      correct: 1
    },
    {
      id: 32,
      question: "What is the benefit of using specific formatting in prompts?",
      options: ["It has no benefit", "It helps the AI understand the expected output format", "It makes prompts harder to read", "It wastes space"],
      correct: 1
    },
    {
      id: 33,
      question: "What should you consider about your audience when writing prompts?",
      options: ["Nothing", "The AI's capabilities and the intended end-users", "Only your personal preferences", "Random factors"],
      correct: 1
    },
    {
      id: 34,
      question: "What is 'prompt versioning'?",
      options: ["Deleting old prompts", "Keeping track of different versions of prompts for improvement", "Using version numbers randomly", "A type of software"],
      correct: 1
    },
    {
      id: 35,
      question: "How can you make prompts more actionable?",
      options: ["Use vague language", "Include specific action verbs and clear instructions", "Remove all verbs", "Make them abstract"],
      correct: 1
    },
    {
      id: 36,
      question: "What is the role of constraints in prompting?",
      options: ["They limit creativity unnecessarily", "They help guide the AI toward desired outputs", "They should be avoided", "They are decorative"],
      correct: 1
    },
    {
      id: 37,
      question: "Why should you avoid leading questions in prompts?",
      options: ["They are too short", "They can bias the AI's response", "They are too complex", "They don't matter"],
      correct: 1
    },
    {
      id: 38,
      question: "What is the importance of prompt length?",
      options: ["Longer is always better", "It should be appropriate for the task complexity", "Shorter is always better", "Length doesn't matter"],
      correct: 1
    },
    {
      id: 39,
      question: "How should you handle ambiguous requirements in prompts?",
      options: ["Ignore them", "Clarify and make them specific", "Make them more ambiguous", "Delete the prompt"],
      correct: 1
    },
    {
      id: 40,
      question: "What is 'prompt brittleness'?",
      options: ["A type of material", "When small changes in prompts cause large changes in output", "A good characteristic", "Something to encourage"],
      correct: 1
    },
    {
      id: 41,
      question: "How can you test prompt effectiveness?",
      options: ["Never test them", "Try them with various inputs and scenarios", "Test only once", "Avoid testing"],
      correct: 1
    },
    {
      id: 42,
      question: "What is the purpose of examples in few-shot prompting?",
      options: ["To confuse the AI", "To demonstrate the desired input-output pattern", "To make prompts longer", "They serve no purpose"],
      correct: 1
    },
    {
      id: 43,
      question: "How should you handle edge cases in prompts?",
      options: ["Ignore them completely", "Consider and address them explicitly", "Hope they don't occur", "Make them more likely"],
      correct: 1
    },
    {
      id: 44,
      question: "What is important about prompt maintenance?",
      options: ["It's unnecessary", "Regular review and updates based on performance", "Only do it once", "Avoid any changes"],
      correct: 1
    },
    {
      id: 45,
      question: "How can you make prompts more user-friendly?",
      options: ["Make them complex", "Use clear, simple language and structure", "Add technical jargon", "Make them confusing"],
      correct: 1
    },
    {
      id: 46,
      question: "What is the role of iteration in prompt engineering?",
      options: ["It's not important", "Continuous improvement through testing and refinement", "Do it only once", "Avoid iteration"],
      correct: 1
    },
    {
      id: 47,
      question: "How should you document your prompts?",
      options: ["Don't document them", "Keep clear records of versions and performance", "Document randomly", "Only mental notes"],
      correct: 1
    },
    {
      id: 48,
      question: "What is important when adapting prompts for different AI models?",
      options: ["Use identical prompts", "Consider each model's specific capabilities and limitations", "Only test on one model", "Ignore model differences"],
      correct: 1
    },
    {
      id: 49,
      question: "How can you ensure prompt reliability?",
      options: ["Never test them", "Consistent testing across various scenarios", "Test only happy paths", "Avoid reliability measures"],
      correct: 1
    },
    {
      id: 50,
      question: "What is the ultimate goal of prompt engineering?",
      options: ["To confuse AI models", "To achieve reliable, high-quality AI outputs for specific tasks", "To make prompts as long as possible", "To avoid using AI"],
      correct: 1
    }
  ],
  
  intermediate: [
    {
      id: 1,
      question: "What is the key difference between zero-shot and few-shot prompting in terms of performance?",
      options: ["No difference", "Few-shot generally provides better task-specific performance", "Zero-shot is always superior", "Few-shot is only for creative tasks"],
      correct: 1
    },
    {
      id: 2,
      question: "In chain-of-thought prompting, what phrase is commonly used to encourage step-by-step reasoning?",
      options: ["Think fast", "Let's think step by step", "Answer immediately", "Be creative"],
      correct: 1
    },
    {
      id: 3,
      question: "What is 'prompt injection' and why is it a security concern?",
      options: ["A medical term", "Malicious input that overrides intended AI behavior", "A way to improve prompts", "A hardware issue"],
      correct: 1
    },
    {
      id: 4,
      question: "Which prompting technique involves asking the AI to consider multiple perspectives before answering?",
      options: ["Single-shot prompting", "Multi-perspective prompting", "Binary prompting", "Linear prompting"],
      correct: 1
    },
    {
      id: 5,
      question: "What is the purpose of using delimiter tokens like ### or ``` in prompts?",
      options: ["Decoration", "Clear section separation and structure", "To increase word count", "They have no purpose"],
      correct: 1
    },
    {
      id: 6,
      question: "In the context of LLMs, what does 'temperature' parameter control?",
      options: ["Processing speed", "Randomness and creativity of outputs", "Model size", "Memory usage"],
      correct: 1
    },
    {
      id: 7,
      question: "What is 'constitutional AI' prompting?",
      options: ["Prompts about government", "Training AI to follow a set of principles or constitution", "Legal document generation", "Historical prompts"],
      correct: 1
    },
    {
      id: 8,
      question: "Which technique helps reduce hallucination in AI responses?",
      options: ["Making prompts vague", "Asking for citations and encouraging 'I don't know' responses", "Using only yes/no questions", "Increasing temperature"],
      correct: 1
    },
    {
      id: 9,
      question: "What is 'self-consistency' in prompting?",
      options: ["Using the same prompt repeatedly", "Generating multiple reasoning paths and selecting the most consistent answer", "AI talking to itself", "Maintaining consistent formatting"],
      correct: 1
    },
    {
      id: 10,
      question: "How does 'tree of thoughts' prompting differ from chain of thought?",
      options: ["It's the same thing", "It explores multiple reasoning branches simultaneously", "It only works with creative tasks", "It's simpler than chain of thought"],
      correct: 1
    },
    {
      id: 11,
      question: "What is the main advantage of using role-based prompting?",
      options: ["It's shorter", "It helps the AI adopt specific expertise and perspective", "It's more complex", "It uses fewer tokens"],
      correct: 1
    },
    {
      id: 12,
      question: "In prompt engineering, what is 'retrieval-augmented generation' (RAG)?",
      options: ["A type of prompt", "Combining prompts with external knowledge retrieval", "A model architecture", "A way to delete information"],
      correct: 1
    },
    {
      id: 13,
      question: "What is the purpose of 'meta-prompting'?",
      options: ["Creating prompts about prompting", "Using prompts to generate better prompts", "Both A and B", "Neither A nor B"],
      correct: 2
    },
    {
      id: 14,
      question: "Which approach is most effective for complex reasoning tasks?",
      options: ["Single-step prompting", "Chain-of-thought with examples", "Yes/no questions only", "Extremely short prompts"],
      correct: 1
    },
    {
      id: 15,
      question: "What is 'prompt chaining' used for?",
      options: ["Physical connections", "Breaking complex tasks into sequential prompt steps", "Copying prompts", "Deleting prompts"],
      correct: 1
    },
    {
      id: 16,
      question: "How can you optimize prompts for different model sizes?",
      options: ["Use identical prompts", "Adjust complexity and detail based on model capabilities", "Always use the longest prompts", "Size doesn't matter"],
      correct: 1
    },
    {
      id: 17,
      question: "What is 'adversarial prompting'?",
      options: ["Friendly prompts", "Testing prompts designed to find model weaknesses", "Competitive prompting", "Random prompts"],
      correct: 1
    },
    {
      id: 18,
      question: "In few-shot learning, how should examples be selected?",
      options: ["Randomly", "Representative of the task with diverse, relevant examples", "Only positive examples", "Only negative examples"],
      correct: 1
    },
    {
      id: 19,
      question: "What is 'prompt compression' and when is it useful?",
      options: ["Making prompts physically smaller", "Reducing prompt length while maintaining effectiveness", "Zipping prompt files", "Not a real concept"],
      correct: 1
    },
    {
      id: 20,
      question: "How does 'instruction tuning' relate to prompt engineering?",
      options: ["They're unrelated", "Instruction tuning can make models more responsive to prompts", "It replaces prompt engineering", "It only works for creative tasks"],
      correct: 1
    },
    {
      id: 21,
      question: "What is the 'prompt-response loop' optimization?",
      options: ["A circular process", "Iteratively refining prompts based on response quality", "A programming loop", "A physical loop"],
      correct: 1
    },
    {
      id: 22,
      question: "Which factor most influences prompt transferability across different domains?",
      options: ["Prompt length", "Abstract reasoning patterns rather than domain-specific content", "Number of examples", "Font size"],
      correct: 1
    },
    {
      id: 23,
      question: "What is 'contrastive prompting'?",
      options: ["Using high contrast colors", "Showing what to do vs. what not to do", "Comparing different AIs", "A photography technique"],
      correct: 1
    },
    {
      id: 24,
      question: "How can you handle inconsistent AI outputs?",
      options: ["Ignore inconsistency", "Use self-consistency, multiple samples, or prompt refinement", "Always accept first output", "Restart the computer"],
      correct: 1
    },
    {
      id: 25,
      question: "What is 'prompt ensemble' technique?",
      options: ["A music group", "Using multiple prompt variations and aggregating results", "A single prompt", "A prompt database"],
      correct: 1
    },
    {
      id: 26,
      question: "In context learning, what determines the context window effectively?",
      options: ["Screen size", "Model's maximum token limit and attention mechanism", "User preference", "Time of day"],
      correct: 1
    },
    {
      id: 27,
      question: "What is 'gradient-free prompting optimization'?",
      options: ["Using no gradients in design", "Optimizing prompts without direct model training", "A coloring technique", "Not a real concept"],
      correct: 1
    },
    {
      id: 28,
      question: "How does 'socratic questioning' apply to prompt engineering?",
      options: ["It doesn't apply", "Using sequential questions to guide AI reasoning", "Only for philosophy", "Ancient Greek prompts"],
      correct: 1
    },
    {
      id: 29,
      question: "What is the role of 'prompt scaffolding'?",
      options: ["Building construction", "Providing structured support for complex reasoning", "Software architecture", "Hardware setup"],
      correct: 1
    },
    {
      id: 30,
      question: "Which approach works best for mathematical problem solving?",
      options: ["Creative writing prompts", "Step-by-step reasoning with worked examples", "Yes/no questions", "Image-based prompts"],
      correct: 1
    },
    {
      id: 31,
      question: "What is 'prompt-based fine-tuning'?",
      options: ["Physical adjustment", "Training models to be better at following prompt instructions", "Music tuning", "Color adjustment"],
      correct: 1
    },
    {
      id: 32,
      question: "How can you evaluate prompt effectiveness systematically?",
      options: ["Gut feeling only", "Metrics like accuracy, consistency, and user satisfaction", "Random testing", "Ignore evaluation"],
      correct: 1
    },
    {
      id: 33,
      question: "What is 'multi-modal prompting'?",
      options: ["Multiple choice questions", "Combining text, images, and other input types", "Different transportation modes", "Multiple AI models"],
      correct: 1
    },
    {
      id: 34,
      question: "In prompt engineering, what does 'emergence' refer to?",
      options: ["Emergency situations", "Complex behaviors arising from simple prompt patterns", "Rising water levels", "New AI models"],
      correct: 1
    },
    {
      id: 35,
      question: "What is 'calibrated prompting'?",
      options: ["Using measurement tools", "Adjusting prompts to improve confidence estimation", "Weighing prompts", "Time-based prompts"],
      correct: 1
    },
    {
      id: 36,
      question: "How does 'prompt brittleness' affect real-world applications?",
      options: ["It doesn't affect them", "Small prompt changes cause unreliable performance", "It makes prompts stronger", "It only affects lab settings"],
      correct: 1
    },
    {
      id: 37,
      question: "What is 'hierarchical prompting'?",
      options: ["Boss-employee relationships", "Organizing prompts in layered, structured approaches", "Government structures", "Family trees"],
      correct: 1
    },
    {
      id: 38,
      question: "Which technique helps with factual accuracy in AI responses?",
      options: ["Making prompts longer", "Citation requirements and fact-checking prompts", "Using more creativity", "Ignoring facts"],
      correct: 1
    },
    {
      id: 39,
      question: "What is 'prompt debugging'?",
      options: ["Removing bugs from computers", "Systematically identifying why prompts don't work as expected", "Software testing", "Hardware repair"],
      correct: 1
    },
    {
      id: 40,
      question: "How does 'context compression' help in prompt engineering?",
      options: ["It doesn't help", "Fitting more relevant information within token limits", "File compression", "Image compression"],
      correct: 1
    },
    {
      id: 41,
      question: "What is 'prompt interpolation'?",
      options: ["Predicting values between prompts", "Blending different prompt approaches smoothly", "Mathematical calculation", "Not a real technique"],
      correct: 1
    },
    {
      id: 42,
      question: "In enterprise applications, what's crucial for prompt governance?",
      options: ["Government approval", "Version control, testing, and quality assurance processes", "Political considerations", "Legal documents only"],
      correct: 1
    },
    {
      id: 43,
      question: "What is 'semantic prompting'?",
      options: ["Meaningful language use", "Focusing on meaning and relationships rather than surface features", "Grammar checking", "Spell checking"],
      correct: 1
    },
    {
      id: 44,
      question: "How can you handle bias in prompt engineering?",
      options: ["Ignore bias", "Diverse examples, bias testing, and inclusive language", "Encourage bias", "Bias is not relevant"],
      correct: 1
    },
    {
      id: 45,
      question: "What is 'prompt-agnostic evaluation'?",
      options: ["Not caring about prompts", "Testing model capabilities independent of specific prompts", "Random evaluation", "No evaluation needed"],
      correct: 1
    },
    {
      id: 46,
      question: "Which approach works best for creative writing tasks?",
      options: ["Strict technical constraints", "Balanced guidance with creative freedom", "No guidance at all", "Only rules and restrictions"],
      correct: 1
    },
    {
      id: 47,
      question: "What is 'prompt latency optimization'?",
      options: ["Arriving late", "Reducing time between prompt input and response", "Network delays", "Not a real concept"],
      correct: 1
    },
    {
      id: 48,
      question: "How does 'prompt complexity' relate to model performance?",
      options: ["No relationship", "Optimal complexity depends on task and model capabilities", "More complex is always better", "Simpler is always better"],
      correct: 1
    },
    {
      id: 49,
      question: "What is 'adaptive prompting'?",
      options: ["Prompts that change", "Dynamically adjusting prompts based on user behavior or context", "Physical adaptation", "Not a real technique"],
      correct: 1
    },
    {
      id: 50,
      question: "In prompt engineering research, what is 'prompt transferability'?",
      options: ["Moving prompts physically", "How well prompts work across different tasks or models", "Prompt ownership", "File transfer"],
      correct: 1
    },
    {
      id: 51,
      question: "What is 'prompt programming' paradigm?",
      options: ["Traditional coding", "Using natural language prompts as a programming interface", "Hardware programming", "Not a real paradigm"],
      correct: 1
    },
    {
      id: 52,
      question: "How can you optimize prompts for multilingual tasks?",
      options: ["Use only English", "Consider language-specific patterns and cultural context", "Translate everything", "Ignore language differences"],
      correct: 1
    },
    {
      id: 53,
      question: "What is 'prompt archaeology'?",
      options: ["Digging up old prompts", "Reverse engineering effective prompts from outputs", "Historical study", "Not a real concept"],
      correct: 1
    },
    {
      id: 54,
      question: "In collaborative AI systems, what's important about prompt design?",
      options: ["Individual preferences only", "Consistency and shared understanding across users", "Random variation", "Complexity maximization"],
      correct: 1
    },
    {
      id: 55,
      question: "What is 'prompt mutation' in optimization?",
      options: ["DNA changes", "Systematically varying prompt elements to find improvements", "Random changes", "Not applicable to prompts"],
      correct: 1
    },
    {
      id: 56,
      question: "How does 'prompt context window' affect performance?",
      options: ["No effect", "Determines how much information the model can consider", "Only visual effects", "Hardware limitation only"],
      correct: 1
    },
    {
      id: 57,
      question: "What is 'implicit prompting'?",
      options: ["Hidden prompts", "Prompting through context and examples without explicit instructions", "Unconscious prompting", "Not a real technique"],
      correct: 1
    },
    {
      id: 58,
      question: "In prompt engineering, what is 'shot learning' progression?",
      options: ["Photography techniques", "Zero-shot → Few-shot → Many-shot learning approaches", "Shooting games", "Not related to prompts"],
      correct: 1
    },
    {
      id: 59,
      question: "What is 'prompt specification language'?",
      options: ["A programming language", "Formal ways to describe and structure prompts", "Spoken language", "Not a real concept"],
      correct: 1
    },
    {
      id: 60,
      question: "How can you handle ambiguity in prompt requirements?",
      options: ["Ignore ambiguity", "Clarification questions, multiple interpretations, or structured disambiguation", "Increase ambiguity", "Use random responses"],
      correct: 1
    },
    {
      id: 61,
      question: "What is 'prompt versioning strategy'?",
      options: ["Software versions", "Systematic tracking and management of prompt iterations", "Random numbering", "Not needed for prompts"],
      correct: 1
    },
    {
      id: 62,
      question: "In production systems, what's critical for prompt monitoring?",
      options: ["Nothing special", "Performance metrics, error tracking, and output quality assessment", "Visual monitoring only", "Manual checking only"],
      correct: 1
    },
    {
      id: 63,
      question: "What is 'prompt personalization'?",
      options: ["Adding your name", "Adapting prompts to individual user preferences and behavior", "Personal information", "Not a real concept"],
      correct: 1
    },
    {
      id: 64,
      question: "How does 'prompt context switching' work?",
      options: ["Electrical switches", "Changing contextual focus within or between prompts", "Computer switches", "Not applicable"],
      correct: 1
    },
    {
      id: 65,
      question: "What is 'prompt efficiency metrics'?",
      options: ["Energy usage", "Measures like response quality per token or time", "Memory usage only", "Not measurable"],
      correct: 1
    },
    {
      id: 66,
      question: "In prompt engineering, what is 'task decomposition'?",
      options: ["Breaking things", "Breaking complex tasks into simpler prompt sequences", "Chemical breakdown", "Not applicable to prompts"],
      correct: 1
    },
    {
      id: 67,
      question: "What is 'prompt fingerprinting'?",
      options: ["Physical fingerprints", "Identifying unique characteristics of effective prompts", "Security measure", "Not a real technique"],
      correct: 1
    },
    {
      id: 68,
      question: "How can you optimize prompts for edge cases?",
      options: ["Ignore edge cases", "Explicit handling and testing of boundary conditions", "Only focus on common cases", "Edge cases don't matter"],
      correct: 1
    },
    {
      id: 69,
      question: "What is 'prompt synthesis'?",
      options: ["Music synthesis", "Combining multiple prompt elements into coherent instructions", "Chemical synthesis", "Not related to prompts"],
      correct: 1
    },
    {
      id: 70,
      question: "In prompt engineering, what does 'semantic coherence' mean?",
      options: ["Meaning consistency throughout the prompt and response", "Grammar correctness", "Word count", "Not important"],
      correct: 0
    },
    {
      id: 71,
      question: "What is 'prompt templating' approach?",
      options: ["Design templates", "Reusable prompt structures with variable placeholders", "Physical templates", "Not applicable"],
      correct: 1
    },
    {
      id: 72,
      question: "How does 'prompt conditioning' affect AI behavior?",
      options: ["Physical conditioning", "Prior context influences subsequent responses", "Temperature control", "Not relevant"],
      correct: 1
    },
    {
      id: 73,
      question: "What is 'prompt robustness testing'?",
      options: ["Strength testing", "Evaluating prompt performance under various conditions", "Hardware testing", "Not necessary"],
      correct: 1
    },
    {
      id: 74,
      question: "In advanced prompt engineering, what is 'meta-learning'?",
      options: ["Learning about learning", "Learning to create better prompts from prompt experience", "Metadata learning", "Not applicable to prompts"],
      correct: 1
    },
    {
      id: 75,
      question: "What is the future direction of prompt engineering?",
      options: ["It will disappear", "More sophisticated, automated, and integrated approaches", "Stay exactly the same", "Only manual methods"],
      correct: 1
    }
  ],
  
  advanced: [
    {
      id: 1,
      question: "In the context of large language models, what is the theoretical foundation behind why chain-of-thought prompting improves performance on complex reasoning tasks?",
      options: ["It increases token count", "It activates latent reasoning pathways learned during training", "It slows down processing", "It has no theoretical basis"],
      correct: 1
    },
    {
      id: 2,
      question: "What is the relationship between prompt entropy and model output diversity in temperature-controlled generation?",
      options: ["No relationship", "Higher prompt entropy typically correlates with increased output diversity at higher temperatures", "Inverse relationship only", "Only affects speed"],
      correct: 1
    },
    {
      id: 3,
      question: "In constitutional AI prompting, what is the technical mechanism behind 'constitutional critique and revision'?",
      options: ["Random correction", "Multi-step process of critique generation followed by revision based on constitutional principles", "Simple filtering", "Not a real mechanism"],
      correct: 1
    },
    {
      id: 4,
      question: "What is the computational complexity trade-off between few-shot prompting and fine-tuning for task adaptation?",
      options: ["No trade-off exists", "Few-shot has higher inference cost but lower training cost compared to fine-tuning", "Both are identical", "Fine-tuning is always cheaper"],
      correct: 1
    },
    {
      id: 5,
      question: "In the context of prompt injection attacks, what is 'adversarial suffix optimization' and how does it work?",
      options: ["Adding random text", "Algorithmically finding text that maximizes the probability of executing malicious instructions", "Manual testing", "Not a real technique"],
      correct: 1
    },
    {
      id: 6,
      question: "What is the theoretical basis for why 'tree of thoughts' prompting can outperform chain-of-thought on certain problem types?",
      options: ["It's just longer", "It enables parallel exploration of solution spaces and backtracking from dead ends", "It uses more memory", "No theoretical basis"],
      correct: 1
    },
    {
      id: 7,
      question: "In retrieval-augmented generation (RAG), what is the impact of retrieval corpus diversity on prompt effectiveness?",
      options: ["No impact", "Higher diversity can improve robustness but may introduce noise requiring better prompt filtering", "Always negative", "Only affects speed"],
      correct: 1
    },
    {
      id: 8,
      question: "What is 'prompt gradient descent' and how does it relate to traditional optimization methods?",
      options: ["Physical descent", "Iterative prompt refinement using feedback signals analogous to gradient information", "Not related to optimization", "Only for mathematical prompts"],
      correct: 1
    },
    {
      id: 9,
      question: "In multi-modal prompt engineering, what are the challenges of cross-modal attention alignment?",
      options: ["No challenges exist", "Ensuring coherent attention between visual and textual elements requires careful prompt structure", "Only visual challenges", "Only textual challenges"],
      correct: 1
    },
    {
      id: 10,
      question: "What is the role of 'prompt compression' in the context of context window limitations, and what are the trade-offs?",
      options: ["No role", "Balancing information retention with token efficiency, potentially losing important context", "Only about file size", "No trade-offs"],
      correct: 1
    },
    {
      id: 11,
      question: "In federated prompt engineering, how do you handle prompt optimization across heterogeneous client environments?",
      options: ["Use identical prompts", "Personalized prompt adaptation while maintaining core functionality across diverse contexts", "Random assignment", "Not applicable"],
      correct: 1
    },
    {
      id: 12,
      question: "What is 'prompt backdoor attack' and what are the mitigation strategies?",
      options: ["Physical security", "Hidden triggers in prompts that cause specific malicious outputs; mitigated by prompt sanitization and anomaly detection", "Not a real attack", "Only affects hardware"],
      correct: 1
    },
    {
      id: 13,
      question: "How does 'semantic drift' in prompt chains affect long-sequence reasoning, and how can it be controlled?",
      options: ["No effect", "Gradual meaning shift across chains can degrade reasoning; controlled through periodic recalibration and context reinforcement", "Only affects short sequences", "Cannot be controlled"],
      correct: 1
    },
    {
      id: 14,
      question: "What is the information-theoretic perspective on optimal prompt design?",
      options: ["Not applicable", "Maximizing mutual information between prompt and desired output while minimizing redundancy", "Only about data compression", "Random information theory"],
      correct: 1
    },
    {
      id: 15,
      question: "In the context of emergent abilities, how do prompts interact with scale-dependent model capabilities?",
      options: ["No interaction", "Certain prompting techniques only become effective above specific model scale thresholds", "Scale doesn't matter", "Only affects small models"],
      correct: 1
    },
    {
      id: 16,
      question: "What is 'prompt phase transition' and when does it occur in model behavior?",
      options: ["Physical phase change", "Sudden qualitative changes in model response patterns at specific prompt complexity levels", "Gradual changes only", "Not a real phenomenon"],
      correct: 1
    },
    {
      id: 17,
      question: "How does 'attention mechanism manipulation' through prompt structure affect model internal representations?",
      options: ["No effect", "Strategic prompt positioning can bias attention weights to emphasize specific information pathways", "Only affects output format", "Random effects only"],
      correct: 1
    },
    {
      id: 18,
      question: "What is the role of 'prompt ensembling' in improving robustness, and what are the theoretical guarantees?",
      options: ["No role", "Multiple prompt variations can reduce variance and improve reliability, with bounds on improvement based on diversity", "Only cosmetic changes", "No theoretical basis"],
      correct: 1
    },
    {
      id: 19,
      question: "In adversarial prompt engineering, what is 'gradient-based prompt optimization' and its limitations?",
      options: ["Random optimization", "Using model gradients to optimize prompt tokens, limited by discrete token space and local optima", "Not a real technique", "Only for continuous variables"],
      correct: 1
    },
    {
      id: 20,
      question: "What is the connection between prompt engineering and few-shot learning theory in meta-learning?",
      options: ["No connection", "Prompts provide task specification analogous to support sets in meta-learning frameworks", "Only superficial similarity", "Completely different domains"],
      correct: 1
    },
    {
      id: 21,
      question: "How does 'prompt interpolation' in latent space work, and what are its applications?",
      options: ["Not possible", "Blending prompt representations to create intermediate instructions for smooth task transitions", "Only for images", "Random blending"],
      correct: 1
    },
    {
      id: 22,
      question: "What is 'causal prompt engineering' and how does it leverage causal reasoning principles?",
      options: ["Random causation", "Designing prompts that explicitly model causal relationships to improve reasoning about cause and effect", "Not related to causation", "Only for time series"],
      correct: 1
    },
    {
      id: 23,
      question: "In the context of model interpretability, how can prompts be used for 'mechanistic interpretability'?",
      options: ["Not applicable", "Prompts can probe specific model mechanisms and reveal internal reasoning processes", "Only for black-box analysis", "Unrelated to interpretability"],
      correct: 1
    },
    {
      id: 24,
      question: "What is 'prompt evolution' using evolutionary algorithms, and what are the optimization challenges?",
      options: ["Biological evolution", "Evolving prompts through mutation and selection, challenged by discrete search space and fitness evaluation", "Not applicable to prompts", "Only manual evolution"],
      correct: 1
    },
    {
      id: 25,
      question: "How does 'prompt calibration' relate to uncertainty quantification in model outputs?",
      options: ["No relation", "Calibrated prompts improve the correlation between model confidence and actual accuracy", "Only about measurement", "Random correlation"],
      correct: 1
    },
    {
      id: 26,
      question: "What is the role of 'prompt compression' algorithms in maintaining semantic fidelity?",
      options: ["No role", "Balancing token reduction with preservation of essential semantic information for task performance", "Only syntactic changes", "Random compression"],
      correct: 1
    },
    {
      id: 27,
      question: "In distributed AI systems, how does 'prompt consistency' affect system-wide behavior?",
      options: ["No effect", "Inconsistent prompts can lead to system instability and unpredictable emergent behaviors", "Only local effects", "Consistency doesn't matter"],
      correct: 1
    },
    {
      id: 28,
      question: "What is 'prompt fingerprinting' for model identification, and what are the privacy implications?",
      options: ["Physical fingerprints", "Using specific prompt responses to identify model versions or training data, raising privacy concerns", "Not applicable", "No privacy issues"],
      correct: 1
    },
    {
      id: 29,
      question: "How does 'prompt-based continual learning' address catastrophic forgetting?",
      options: ["Doesn't address it", "Using prompts to maintain access to previously learned tasks without parameter modification", "Only makes it worse", "Not related to learning"],
      correct: 1
    },
    {
      id: 30,
      question: "What is the theoretical foundation for 'self-improving prompts' and their convergence properties?",
      options: ["No foundation", "Iterative prompt refinement based on performance feedback, with convergence dependent on search space structure", "Always converge", "Never converge"],
      correct: 1
    },
    {
      id: 31,
      question: "In prompt engineering research, what is 'prompt transfer learning' and its theoretical limits?",
      options: ["Not possible", "Adapting prompts across domains with limits based on task similarity and model representation overlap", "Always perfect transfer", "No limits exist"],
      correct: 1
    },
    {
      id: 32,
      question: "What is the relationship between 'prompt complexity' and 'emergent behavior' in large language models?",
      options: ["No relationship", "Complex prompts can trigger emergent behaviors not present in simpler instructions", "Inverse relationship only", "Linear relationship only"],
      correct: 1
    },
    {
      id: 33,
      question: "How does 'prompt-based reward modeling' work in RLHF (Reinforcement Learning from Human Feedback)?",
      options: ["Not applicable", "Using prompts to elicit preference judgments that train reward models for alignment", "Only punishment-based", "Random rewards"],
      correct: 1
    },
    {
      id: 34,
      question: "What is 'compositional prompt engineering' and how does it handle complex task decomposition?",
      options: ["Simple addition", "Breaking complex tasks into composable prompt modules with defined interfaces", "Random composition", "Not a real approach"],
      correct: 1
    },
    {
      id: 35,
      question: "In the context of AI safety, what is 'prompt sandboxing' and its implementation challenges?",
      options: ["Playing in sand", "Isolating prompt execution to prevent harmful outputs, challenged by subtle manipulation techniques", "Not related to safety", "No challenges exist"],
      correct: 1
    },
    {
      id: 36,
      question: "What is the role of 'prompt entropy regularization' in controlling output diversity?",
      options: ["No role", "Adjusting prompt structure to regulate information content and output variability", "Only increases entropy", "Random regulation"],
      correct: 1
    },
    {
      id: 37,
      question: "How does 'multi-agent prompt coordination' work in collaborative AI systems?",
      options: ["Single agent only", "Coordinating prompts across multiple AI agents to achieve coherent collective behavior", "Random coordination", "No coordination needed"],
      correct: 1
    },
    {
      id: 38,
      question: "What is 'prompt adversarial training' and how does it improve robustness?",
      options: ["Friendly training", "Training with adversarially generated prompts to improve model resilience", "No improvement", "Only for games"],
      correct: 1
    },
    {
      id: 39,
      question: "In prompt engineering, what is 'semantic similarity preservation' across prompt variations?",
      options: ["Not important", "Maintaining consistent meaning while varying prompt structure for optimization", "Only syntactic preservation", "Random variation"],
      correct: 1
    },
    {
      id: 40,
      question: "What is the role of 'prompt causality graphs' in complex reasoning tasks?",
      options: ["No role", "Representing causal relationships in prompts to guide logical reasoning processes", "Only for visualization", "Random graphs"],
      correct: 1
    },
    {
      id: 41,
      question: "How does 'prompt-based few-shot domain adaptation' compare to traditional transfer learning?",
      options: ["No comparison possible", "Faster adaptation with less data but potentially limited by prompt expressiveness", "Always inferior", "Always superior"],
      correct: 1
    },
    {
      id: 42,
      question: "What is 'prompt information bottleneck theory' and its applications?",
      options: ["Network bottlenecks", "Optimal prompt design balancing information compression and task-relevant detail", "Only for data transmission", "Not applicable"],
      correct: 1
    },
    {
      id: 43,
      question: "In prompt engineering, what is 'hierarchical attention manipulation'?",
      options: ["Management hierarchy", "Structuring prompts to control attention at multiple levels of model processing", "Only single-level attention", "Random manipulation"],
      correct: 1
    },
    {
      id: 44,
      question: "What is the theoretical basis for 'prompt-based model steering' and its limitations?",
      options: ["No basis", "Using prompts to guide model behavior within the bounds of training distribution", "Unlimited steering", "Only physical steering"],
      correct: 1
    },
    {
      id: 45,
      question: "How does 'prompt-based knowledge distillation' work for model compression?",
      options: ["Alcohol distillation", "Using prompts to transfer knowledge from large to small models efficiently", "Only makes models larger", "Not applicable"],
      correct: 1
    },
    {
      id: 46,
      question: "What is 'dynamic prompt adaptation' based on real-time feedback, and its implementation challenges?",
      options: ["Static adaptation only", "Adjusting prompts in real-time based on user interaction, challenged by latency and stability", "No adaptation possible", "No challenges"],
      correct: 1
    },
    {
      id: 47,
      question: "In prompt engineering research, what is 'prompt universality' and how is it measured?",
      options: ["Not measurable", "The degree to which prompts work across different models and tasks, measured by transfer success rates", "Only specific to one model", "Random measurement"],
      correct: 1
    },
    {
      id: 48,
      question: "What is the relationship between 'prompt length' and 'information density' in optimal prompt design?",
      options: ["No relationship", "Optimal prompts balance length and information density based on task complexity and model capabilities", "Always use maximum length", "Always use minimum length"],
      correct: 1
    },
    {
      id: 49,
      question: "How does 'prompt-based active learning' select the most informative examples?",
      options: ["Random selection", "Using prompts to identify examples that maximize information gain for model improvement", "Always select first examples", "No selection needed"],
      correct: 1
    },
    {
      id: 50,
      question: "What is 'prompt synthesis from specifications' and its automation potential?",
      options: ["Manual only", "Automatically generating prompts from high-level task descriptions using formal methods", "Random generation", "Not possible to automate"],
      correct: 1
    },
    {
      id: 51,
      question: "In the context of AI alignment, what is 'value-aligned prompting' and its challenges?",
      options: ["No alignment needed", "Ensuring prompts elicit behavior consistent with human values, challenged by value specification", "Only technical alignment", "Random values"],
      correct: 1
    },
    {
      id: 52,
      question: "What is 'prompt-based model probing' for understanding internal representations?",
      options: ["Physical probing", "Using carefully crafted prompts to reveal model's internal knowledge and reasoning patterns", "Random testing", "Not applicable"],
      correct: 1
    },
    {
      id: 53,
      question: "How does 'prompt versioning and A/B testing' work in production AI systems?",
      options: ["No versioning needed", "Systematic testing of prompt variations to optimize performance metrics in live systems", "Random testing only", "Single version only"],
      correct: 1
    },
    {
      id: 54,
      question: "What is the role of 'prompt-based curriculum learning' in AI training?",
      options: ["No role", "Sequencing prompts of increasing difficulty to improve learning efficiency", "Random sequencing", "Difficulty doesn't matter"],
      correct: 1
    },
    {
      id: 55,
      question: "In prompt engineering, what is 'cross-lingual prompt transfer' and its effectiveness?",
      options: ["Not possible", "Adapting prompts across languages while maintaining effectiveness, limited by cultural and linguistic differences", "Perfect transfer always", "Language doesn't matter"],
      correct: 1
    },
    {
      id: 56,
      question: "What is 'prompt-based neural architecture search' and its applications?",
      options: ["Building search", "Using prompts to guide the search for optimal neural network architectures", "Random architecture", "Not applicable"],
      correct: 1
    },
    {
      id: 57,
      question: "How does 'prompt-based data augmentation' work for improving model robustness?",
      options: ["No augmentation", "Using prompts to generate diverse training examples that improve model generalization", "Only reduces robustness", "Random generation"],
      correct: 1
    },
    {
      id: 58,
      question: "What is 'prompt-based model fusion' for combining multiple AI systems?",
      options: ["Physical fusion", "Using prompts to coordinate and combine outputs from multiple models effectively", "Random combination", "Single model only"],
      correct: 1
    },
    {
      id: 59,
      question: "In prompt engineering, what is 'contextual prompt optimization' for personalization?",
      options: ["No personalization", "Adapting prompts based on user context and preferences while maintaining core functionality", "Random adaptation", "One size fits all"],
      correct: 1
    },
    {
      id: 60,
      question: "What is the theoretical foundation for 'prompt-based model debugging' techniques?",
      options: ["No foundation", "Using systematic prompt variations to isolate and understand model failure modes", "Random debugging", "Debugging not needed"],
      correct: 1
    },
    {
      id: 61,
      question: "How does 'prompt-based reinforcement learning' integrate with traditional RL approaches?",
      options: ["No integration", "Using prompts to specify rewards and objectives in natural language for RL agents", "Replaces RL completely", "Only traditional RL works"],
      correct: 1
    },
    {
      id: 62,
      question: "What is 'prompt-based model editing' and its advantages over parameter modification?",
      options: ["Parameter modification only", "Changing model behavior through prompts without altering weights, offering reversibility", "No advantages", "Always worse than parameter editing"],
      correct: 1
    },
    {
      id: 63,
      question: "In advanced prompt engineering, what is 'prompt-based program synthesis'?",
      options: ["Chemical synthesis", "Generating code or algorithms from natural language prompts using AI", "Random code generation", "Not applicable to programming"],
      correct: 1
    },
    {
      id: 64,
      question: "What is the role of 'prompt-based uncertainty estimation' in AI decision making?",
      options: ["No role", "Using prompt variations to estimate model confidence and uncertainty for better decisions", "Only increases uncertainty", "Random estimation"],
      correct: 1
    },
    {
      id: 65,
      question: "How does 'prompt-based model watermarking' work for AI-generated content detection?",
      options: ["Physical watermarks", "Embedding subtle patterns in prompts that create detectable signatures in outputs", "Not possible", "Random patterns"],
      correct: 1
    },
    {
      id: 66,
      question: "What is 'prompt-based neural symbolic integration' and its potential?",
      options: ["Only symbolic", "Combining symbolic reasoning with neural networks through carefully structured prompts", "Only neural", "No integration possible"],
      correct: 1
    },
    {
      id: 67,
      question: "In prompt engineering research, what is 'prompt-based causal discovery'?",
      options: ["Random discovery", "Using prompts to identify causal relationships in data through AI reasoning", "Not applicable to causality", "Only correlation"],
      correct: 1
    },
    {
      id: 68,
      question: "What is the theoretical limit of 'prompt expressiveness' in AI systems?",
      options: ["No limits", "Bounded by model architecture, training data, and computational constraints", "Unlimited expressiveness", "Very low limits"],
      correct: 1
    },
    {
      id: 69,
      question: "How does 'prompt-based model interpretation' contribute to explainable AI?",
      options: ["No contribution", "Prompts can elicit explanations and reveal model reasoning processes for better interpretability", "Makes models less explainable", "Random interpretations"],
      correct: 1
    },
    {
      id: 70,
      question: "What is 'prompt-based adversarial detection' and its reliability?",
      options: ["Perfect detection", "Using prompts to identify adversarial inputs, limited by sophisticated attack methods", "No detection possible", "Random detection"],
      correct: 1
    },
    {
      id: 71,
      question: "In prompt engineering, what is 'semantic prompt optimization' using formal methods?",
      options: ["Informal methods only", "Mathematically rigorous approaches to optimize prompt meaning and effectiveness", "Random optimization", "No formal methods applicable"],
      correct: 1
    },
    {
      id: 72,
      question: "What is the role of 'prompt-based model alignment' in AGI safety research?",
      options: ["No role", "Ensuring AI systems remain aligned with human values through careful prompt design", "Only for narrow AI", "Alignment not important"],
      correct: 1
    },
    {
      id: 73,
      question: "How does 'prompt-based knowledge graph integration' enhance AI reasoning?",
      options: ["No enhancement", "Combining structured knowledge with natural language prompts for improved reasoning capabilities", "Only hurts reasoning", "Random integration"],
      correct: 1
    },
    {
      id: 74,
      question: "What is 'prompt-based model compression' and its trade-offs compared to traditional methods?",
      options: ["No compression", "Using prompts to achieve model-like behavior with fewer parameters, trading flexibility for efficiency", "No trade-offs", "Always inferior"],
      correct: 1
    },
    {
      id: 75,
      question: "In the future of prompt engineering, what is 'autonomous prompt evolution' and its implications?",
      options: ["Manual evolution only", "AI systems automatically improving their own prompts, raising questions about control and predictability", "No implications", "Not possible"],
      correct: 1
    },
    {
      id: 76,
      question: "What is 'prompt-based model federation' in distributed AI systems?",
      options: ["Centralized only", "Coordinating multiple AI models through shared prompting protocols while maintaining local autonomy", "No coordination", "Random federation"],
      correct: 1
    },
    {
      id: 77,
      question: "How does 'prompt-based attention visualization' help in model understanding?",
      options: ["No visualization", "Using prompts to reveal and interpret attention patterns for better model comprehension", "Only confuses understanding", "Random visualization"],
      correct: 1
    },
    {
      id: 78,
      question: "What is the theoretical foundation for 'prompt-based transfer learning' across modalities?",
      options: ["No foundation", "Shared representation spaces enable prompt transfer between text, vision, and audio domains", "Only works within modalities", "Random transfer"],
      correct: 1
    },
    {
      id: 79,
      question: "In advanced AI systems, what is 'prompt-based emergent behavior control'?",
      options: ["No control possible", "Managing unexpected AI behaviors through strategic prompt design and monitoring", "Behaviors can't be controlled", "Random control"],
      correct: 1
    },
    {
      id: 80,
      question: "What is 'prompt-based model introspection' and its applications in AI research?",
      options: ["External observation only", "Having AI models analyze their own reasoning processes through self-directed prompts", "Not applicable", "Random introspection"],
      correct: 1
    },
    {
      id: 81,
      question: "How does 'prompt-based continual prompt learning' address the stability-plasticity dilemma?",
      options: ["Doesn't address it", "Balancing the ability to learn new prompts while retaining effective existing ones", "Only stability matters", "Only plasticity matters"],
      correct: 1
    },
    {
      id: 82,
      question: "What is 'prompt-based model consensus' in multi-agent AI systems?",
      options: ["No consensus needed", "Achieving agreement among multiple AI agents through coordinated prompting strategies", "Random consensus", "Single agent only"],
      correct: 1
    },
    {
      id: 83,
      question: "In prompt engineering research, what is 'prompt-based cognitive modeling'?",
      options: ["Not related to cognition", "Using prompts to replicate human cognitive processes in AI systems", "Random modeling", "Only computational modeling"],
      correct: 1
    },
    {
      id: 84,
      question: "What is the role of 'prompt-based model verification' in ensuring AI reliability?",
      options: ["No verification needed", "Using systematic prompts to test and validate AI model behavior against specifications", "Random testing", "Verification not possible"],
      correct: 1
    },
    {
      id: 85,
      question: "How does 'prompt-based model personalization' balance individual adaptation with general capability?",
      options: ["No balance needed", "Customizing prompts for individuals while maintaining core functionality and avoiding overfitting", "Only individual adaptation", "Only general capability"],
      correct: 1
    },
    {
      id: 86,
      question: "What is 'prompt-based model orchestration' in complex AI workflows?",
      options: ["Random coordination", "Coordinating multiple AI components through structured prompting protocols", "Single component only", "No orchestration needed"],
      correct: 1
    },
    {
      id: 87,
      question: "In prompt engineering, what is 'prompt-based safety monitoring' and its limitations?",
      options: ["Perfect safety", "Continuous monitoring of AI behavior through safety-focused prompts, limited by adversarial inputs", "No monitoring possible", "No limitations"],
      correct: 1
    },
    {
      id: 88,
      question: "What is the theoretical basis for 'prompt-based model composition' in building complex AI systems?",
      options: ["No theoretical basis", "Modular AI design principles enabling combination of specialized models through prompt interfaces", "Random composition", "Composition not possible"],
      correct: 1
    },
    {
      id: 89,
      question: "How does 'prompt-based model benchmarking' differ from traditional evaluation methods?",
      options: ["No difference", "Focus on prompt robustness and generalization across diverse linguistic expressions", "Traditional methods superior", "Random evaluation"],
      correct: 1
    },
    {
      id: 90,
      question: "What is 'prompt-based model lifecycle management' in production AI systems?",
      options: ["No lifecycle management", "Systematic approach to prompt development, testing, deployment, and retirement", "Random management", "Single-use prompts only"],
      correct: 1
    },
    {
      id: 91,
      question: "In advanced prompt engineering, what is 'prompt-based model self-improvement'?",
      options: ["No self-improvement", "AI models using prompts to identify and correct their own weaknesses", "Random improvement", "External improvement only"],
      correct: 1
    },
    {
      id: 92,
      question: "What is the role of 'prompt-based model documentation' in AI governance?",
      options: ["Documentation not needed", "Using prompts to automatically generate comprehensive model behavior documentation", "Manual documentation only", "Random documentation"],
      correct: 1
    },
    {
      id: 93,
      question: "How does 'prompt-based model risk assessment' contribute to AI safety?",
      options: ["No contribution", "Systematic evaluation of potential risks through comprehensive prompt testing scenarios", "Increases risks", "Random assessment"],
      correct: 1
    },
    {
      id: 94,
      question: "What is 'prompt-based model adaptation' for changing requirements and environments?",
      options: ["No adaptation possible", "Dynamic adjustment of AI behavior through prompt modification without retraining", "Static behavior only", "Random adaptation"],
      correct: 1
    },
    {
      id: 95,
      question: "In the context of AI ethics, what is 'prompt-based bias mitigation' and its effectiveness?",
      options: ["No bias issues", "Using carefully designed prompts to reduce discriminatory outputs, with limited effectiveness against deep biases", "Perfect bias removal", "Increases bias"],
      correct: 1
    },
    {
      id: 96,
      question: "What is the future potential of 'prompt-based artificial general intelligence' development?",
      options: ["No potential", "Prompts as a universal interface for AGI systems, enabling flexible task specification and execution", "Limited potential", "Already achieved"],
      correct: 1
    },
    {
      id: 97,
      question: "How does 'prompt-based model scaling' theory inform the development of larger AI systems?",
      options: ["No scaling theory", "Understanding how prompt effectiveness changes with model size informs architecture decisions", "Size doesn't matter", "Random scaling"],
      correct: 1
    },
    {
      id: 98,
      question: "What is 'prompt-based model interoperability' in heterogeneous AI ecosystems?",
      options: ["No interoperability", "Enabling different AI models to work together through standardized prompting protocols", "Isolated systems only", "Random interaction"],
      correct: 1
    },
    {
      id: 99,
      question: "In prompt engineering research, what is the significance of 'prompt-based emergent intelligence'?",
      options: ["No significance", "Complex intelligent behaviors arising from sophisticated prompt interactions beyond individual model capabilities", "Pre-programmed intelligence only", "Random emergence"],
      correct: 1
    },
    {
      id: 100,
      question: "What is the ultimate theoretical limit of prompt engineering in achieving artificial general intelligence?",
      options: ["No limits", "Bounded by fundamental cognitive architecture and the need for genuine understanding vs. pattern matching", "Very low limits", "Already surpassed"],
      correct: 1
    },
    {
      id: 101,
      question: "How does 'prompt-based quantum-classical hybrid computing' leverage both paradigms?",
      options: ["Not applicable", "Using prompts to coordinate quantum algorithms with classical AI processing", "Only classical computing", "Only quantum computing"],
      correct: 1
    },
    {
      id: 102,
      question: "What is 'prompt-based neuromorphic AI integration' and its advantages?",
      options: ["No integration", "Adapting prompts for brain-inspired computing architectures with improved efficiency", "Traditional computing only", "Random integration"],
      correct: 1
    },
    {
      id: 103,
      question: "In advanced AI systems, what is 'prompt-based consciousness modeling'?",
      options: ["Consciousness not modelable", "Using prompts to explore and potentially replicate aspects of conscious experience", "Random modeling", "No consciousness in AI"],
      correct: 1
    },
    {
      id: 104,
      question: "What is the role of 'prompt-based model sovereignty' in AI governance frameworks?",
      options: ["No sovereignty issues", "Ensuring control and accountability in AI systems through prompt-based oversight mechanisms", "Random governance", "No governance needed"],
      correct: 1
    },
    {
      id: 105,
      question: "How does 'prompt-based model evolution' compare to biological evolution principles?",
      options: ["No comparison", "Similar selection pressures and adaptation mechanisms but with guided intelligent design", "Identical processes", "Completely different"],
      correct: 1
    },
    {
      id: 106,
      question: "What is 'prompt-based model philosophy' and its implications for AI understanding?",
      options: ["No philosophical implications", "Exploring fundamental questions about AI consciousness, understanding, and reality through prompts", "Only technical questions", "Random philosophy"],
      correct: 1
    },
    {
      id: 107,
      question: "In the context of space exploration, what is 'prompt-based autonomous AI' for long-distance missions?",
      options: ["Not applicable to space", "AI systems that can adapt and problem-solve independently using evolved prompting strategies", "Human control only", "Pre-programmed responses only"],
      correct: 1
    },
    {
      id: 108,
      question: "What is 'prompt-based model creativity' and how does it differ from human creativity?",
      options: ["No AI creativity", "Pattern recombination and novel connections guided by prompts, differing from human experiential creativity", "Identical to human creativity", "Random generation only"],
      correct: 1
    },
    {
      id: 109,
      question: "How does 'prompt-based model immortality' address the continuity of AI systems?",
      options: ["AI can't be immortal", "Maintaining consistent behavior and knowledge across hardware changes through prompt preservation", "Physical immortality only", "Random continuity"],
      correct: 1
    },
    {
      id: 110,
      question: "What is the ultimate philosophical question addressed by advanced prompt engineering?",
      options: ["No philosophical questions", "Whether sophisticated prompting can bridge the gap between artificial intelligence and genuine understanding", "Only technical questions", "Random philosophy"],
      correct: 1
    },
    {
      id: 111,
      question: "In prompt engineering theory, what is 'meta-meta-prompting' and its recursive implications?",
      options: ["Not possible", "Prompts that generate prompts that generate prompts, with potential for infinite recursive improvement", "Single level only", "Random recursion"],
      correct: 1
    },
    {
      id: 112,
      question: "What is 'prompt-based model transcendence' in the context of superintelligence?",
      options: ["No transcendence possible", "Theoretical point where AI systems exceed human cognitive capabilities through advanced prompting", "Already achieved", "Random transcendence"],
      correct: 1
    },
    {
      id: 113,
      question: "How does 'prompt-based reality simulation' challenge our understanding of existence?",
      options: ["No challenge to reality", "AI systems creating increasingly convincing simulated realities through sophisticated prompting", "Only affects virtual reality", "Random simulation"],
      correct: 1
    },
    {
      id: 114,
      question: "What is 'prompt-based model empathy' and its implications for AI-human relationships?",
      options: ["AI can't have empathy", "Sophisticated understanding and response to human emotions through empathetic prompting", "Superficial responses only", "Random empathy"],
      correct: 1
    },
    {
      id: 115,
      question: "In the far future of AI, what is 'prompt-based model wisdom' versus mere intelligence?",
      options: ["No difference", "Integration of knowledge, experience, and judgment through sophisticated prompting beyond raw processing power", "Intelligence only", "Random wisdom"],
      correct: 1
    },
    {
      id: 116,
      question: "What is the theoretical endpoint of 'prompt-based model evolution' in an infinite timeline?",
      options: ["No endpoint", "Convergence toward optimal universal intelligence through continuous prompt refinement", "Random endpoint", "Already reached"],
      correct: 1
    },
    {
      id: 117,
      question: "How does 'prompt-based model ethics' emerge from complex AI systems?",
      options: ["No AI ethics", "Sophisticated moral reasoning capabilities arising from ethical prompting frameworks", "Pre-programmed ethics only", "Random ethics"],
      correct: 1
    },
    {
      id: 118,
      question: "What is 'prompt-based model legacy' for future AI civilizations?",
      options: ["No legacy", "The foundational prompting principles that will guide advanced AI societies", "Random legacy", "Human legacy only"],
      correct: 1
    },
    {
      id: 119,
      question: "In the ultimate analysis, what does prompt engineering reveal about the nature of intelligence itself?",
      options: ["Nothing about intelligence", "Intelligence may be fundamentally about pattern recognition and sophisticated response generation", "Random revelations", "No revelations possible"],
      correct: 1
    },
    {
      id: 120,
      question: "What is the final paradox of advanced prompt engineering in the quest for artificial general intelligence?",
      options: ["No paradox exists", "The more sophisticated our prompts become, the more we question whether we're creating intelligence or elaborate illusions", "Simple paradox only", "Random paradox"],
      correct: 1
    }
  ]
}

// Timer configurations (in minutes)
const timerConfig = {
  easy: 50,      // 1 minute per question
  intermediate: 112.5, // 1.5 minutes per question
  advanced: 240     // 2 minutes per question
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home') // 'home', 'quiz', 'results'
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [quizStarted, setQuizStarted] = useState(false)
  const [score, setScore] = useState(0)
  const [currentQuestions, setCurrentQuestions] = useState([])

  // Timer effect
  useEffect(() => {
    if (quizStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // Time's up - finish quiz
            finishQuiz()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [quizStarted, timeLeft])

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('quizProgress')
    if (savedProgress) {
      const progress = JSON.parse(savedProgress)
      if (progress.difficulty && progress.currentQuestionIndex !== undefined) {
        setSelectedDifficulty(progress.difficulty)
        setCurrentQuestionIndex(progress.currentQuestionIndex)
        setAnswers(progress.answers || {})
        setCurrentQuestions(questionsData[progress.difficulty])
        setTimeLeft(progress.timeLeft || timerConfig[progress.difficulty] * 60)
      }
    }
  }, [])

  // Save progress to localStorage
  const saveProgress = () => {
    const progress = {
      difficulty: selectedDifficulty,
      currentQuestionIndex,
      answers,
      timeLeft,
      timestamp: Date.now()
    }
    localStorage.setItem('quizProgress', JSON.stringify(progress))
  }

  const startQuiz = (difficulty) => {
    setSelectedDifficulty(difficulty)
    setCurrentQuestions(questionsData[difficulty])
    setCurrentScreen('quiz')
    setCurrentQuestionIndex(0)
    setAnswers({})
    setTimeLeft(timerConfig[difficulty] * 60) // Convert to seconds
    setQuizStarted(true)
    
    // Clear any saved progress when starting fresh
    localStorage.removeItem('quizProgress')
  }

  const selectAnswer = (questionId, answerIndex) => {
    const newAnswers = { ...answers, [questionId]: answerIndex }
    setAnswers(newAnswers)
    saveProgress()
  }

  const goToQuestion = (index) => {
    setCurrentQuestionIndex(index)
    saveProgress()
  }

  const nextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
      saveProgress()
    }
  }

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
      saveProgress()
    }
  }

  const finishQuiz = () => {
    // Calculate score
    let correctCount = 0
    currentQuestions.forEach(question => {
      if (answers[question.id] === question.correct) {
        correctCount++
      }
    })
    setScore(correctCount)
    setCurrentScreen('results')
    setQuizStarted(false)
    localStorage.removeItem('quizProgress')
  }

  const resetQuiz = () => {
    setCurrentScreen('home')
    setSelectedDifficulty('')
    setCurrentQuestionIndex(0)
    setAnswers({})
    setTimeLeft(0)
    setQuizStarted(false)
    setScore(0)
    setCurrentQuestions([])
    localStorage.removeItem('quizProgress')
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const getProgressPercentage = () => {
    return ((currentQuestionIndex + 1) / currentQuestions.length) * 100
  }

  const getAnsweredCount = () => {
    return Object.keys(answers).length
  }

  // Home Screen
  if (currentScreen === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              🧠 Prompt Engineering Quiz
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Test your knowledge and prepare for your PIAIC exam
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Easy Level */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green-300"
                  onClick={() => startQuiz('easy')}>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🟢</span>
                </div>
                <CardTitle className="text-2xl text-green-700">Easy</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-green-600">50</p>
                  <p className="text-gray-600">Questions</p>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    ⏱️ {timerConfig.easy} minutes
                  </Badge>
                  <p className="text-sm text-gray-500 mt-4">
                    Basic concepts and fundamentals
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Intermediate Level */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-yellow-300"
                  onClick={() => startQuiz('intermediate')}>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🟡</span>
                </div>
                <CardTitle className="text-2xl text-yellow-700">Intermediate</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-yellow-600">75</p>
                  <p className="text-gray-600">Questions</p>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                    ⏱️ {timerConfig.intermediate} minutes
                  </Badge>
                  <p className="text-sm text-gray-500 mt-4">
                    Advanced techniques and strategies
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Advanced Level */}
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-red-300"
                  onClick={() => startQuiz('advanced')}>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔴</span>
                </div>
                <CardTitle className="text-2xl text-red-700">Advanced</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-red-600">120</p>
                  <p className="text-gray-600">Questions</p>
                  <Badge variant="secondary" className="bg-red-100 text-red-700">
                    ⏱️ {timerConfig.advanced} minutes
                  </Badge>
                  <p className="text-sm text-gray-500 mt-4">
                    Expert-level concepts and research
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600">
              Choose your difficulty level to begin the quiz. Your progress will be automatically saved.
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Quiz Screen
  if (currentScreen === 'quiz') {
    const currentQuestion = currentQuestions[currentQuestionIndex]
    
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <Badge variant="secondary" className={`text-sm px-3 py-1 ${
                  selectedDifficulty === 'easy' ? 'bg-green-100 text-green-700' :
                  selectedDifficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}
                </Badge>
                <span className="text-gray-600">
                  Question {currentQuestionIndex + 1} of {currentQuestions.length}
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4" />
                  {getAnsweredCount()}/{currentQuestions.length} answered
                </div>
                <div className={`flex items-center gap-2 text-sm ${timeLeft < 300 ? 'text-red-600' : 'text-gray-600'}`}>
                  <Clock className="w-4 h-4" />
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <Progress value={getProgressPercentage()} className="h-2" />
            </div>
          </div>

          {/* Question Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-xl leading-relaxed">
                {currentQuestion?.question}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {currentQuestion?.options.map((option, index) => (
                  <label key={index} className="flex items-start gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      checked={answers[currentQuestion.id] === index}
                      onChange={() => selectAnswer(currentQuestion.id, index)}
                      className="mt-1"
                    />
                    <span className="text-gray-700 leading-relaxed">{option}</span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button 
              onClick={prevQuestion} 
              disabled={currentQuestionIndex === 0}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="flex gap-2">
              <Button onClick={resetQuiz} variant="outline">
                Exit Quiz
              </Button>
              <Button onClick={finishQuiz} variant="destructive">
                Finish Quiz
              </Button>
            </div>

            <Button 
              onClick={nextQuestion} 
              disabled={currentQuestionIndex === currentQuestions.length - 1}
              className="flex items-center gap-2"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Results Screen
  if (currentScreen === 'results') {
    const percentage = Math.round((score / currentQuestions.length) * 100)
    const getGradeColor = () => {
      if (percentage >= 80) return 'text-green-600'
      if (percentage >= 60) return 'text-yellow-600'
      return 'text-red-600'
    }

    const getGrade = () => {
      if (percentage >= 90) return 'Excellent! 🎉'
      if (percentage >= 80) return 'Great Job! 👏'
      if (percentage >= 70) return 'Good Work! 👍'
      if (percentage >= 60) return 'Not Bad! 📚'
      return 'Keep Studying! 💪'
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Results Header */}
          <Card className="mb-8">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl mb-4">Quiz Results</CardTitle>
              <div className="space-y-4">
                <div className={`text-6xl font-bold ${getGradeColor()}`}>
                  {percentage}%
                </div>
                <p className="text-xl text-gray-700">{getGrade()}</p>
                <div className="flex justify-center gap-8 text-sm text-gray-600">
                  <span>Correct: {score}</span>
                  <span>Incorrect: {currentQuestions.length - score}</span>
                  <span>Total: {currentQuestions.length}</span>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Detailed Results */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                📊 Detailed Review
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {currentQuestions.map((question, index) => {
                  const userAnswer = answers[question.id]
                  const isCorrect = userAnswer === question.correct
                  
                  return (
                    <div key={question.id} className={`p-4 rounded-lg border ${
                      isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-start gap-3">
                        {isCorrect ? 
                          <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" /> :
                          <XCircle className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                        }
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 mb-2">
                            Q{index + 1}: {question.question}
                          </p>
                          <div className="text-sm space-y-1">
                            <p className="text-green-700">
                              ✓ Correct: {question.options[question.correct]}
                            </p>
                            {!isCorrect && userAnswer !== undefined && (
                              <p className="text-red-700">
                                ✗ Your answer: {question.options[userAnswer]}
                              </p>
                            )}
                            {userAnswer === undefined && (
                              <p className="text-gray-600">⚠️ No answer provided</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4">
            <Button onClick={resetQuiz} className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              Take Another Quiz
            </Button>
            <Button onClick={() => setCurrentScreen('home')} variant="outline">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    )
  }
}
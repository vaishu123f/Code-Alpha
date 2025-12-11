import streamlit as st
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import nltk

# Download tokenizer silently
nltk.download('punkt', quiet=True)

# Streamlit UI
st.set_page_config(page_title="FAQ Chatbot", page_icon="🤖")
st.title("🤖 FAQ Chatbot")
st.write("Ask a question — I'll find the closest matching FAQ answer.")

# ----------------------------- #
# FAQ DATA (edit/add as needed)
# ----------------------------- #
faq_pairs = {
    "What is Artificial Intelligence?":
        "Artificial Intelligence (AI) is the simulation of human intelligence in machines.",
    "What is Machine Learning?":
        "Machine Learning is a subset of AI that enables computers to learn from data.",
    "What is CodeAlpha?":
        "CodeAlpha is an organization providing internship programs for students in various domains.",
    "How do I get my internship certificate?":
        "You must complete at least two assigned tasks and submit them through the official submission form.",
    "What language is best for AI?":
        "Python is the most widely used programming language for AI and data science.",
    "Who created this chatbot?":
        "This chatbot was created by Nageshwari S Vaishu as part of the CodeAlpha AI Internship."
}

questions = list(faq_pairs.keys())
answers = list(faq_pairs.values())

# TF-IDF setup
vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(questions)

# ----------------------------- #
# Chat interaction
# ----------------------------- #
user_q = st.text_input("Type your question:")

if st.button("Get Answer"):
    if user_q.strip():
        user_vec = vectorizer.transform([user_q])
        similarity = cosine_similarity(user_vec, X)
        best_index = similarity.argmax()
        st.success(f"**Answer:** {answers[best_index]}")
    else:
        st.warning("Please enter a question first.")

st.caption("Built for CodeAlpha AI Internship – FAQ Chatbot")

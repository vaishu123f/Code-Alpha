import streamlit as st
from deep_translator import GoogleTranslator

# ---------- Page Setup ----------
st.set_page_config(page_title="Language Translation Tool", page_icon="🌐", layout="centered")

st.title("🌐 Language Translation Tool")
st.write("Translate text easily between different languages using Google Translator.")

# ---------- Input Section ----------
text = st.text_area("Enter text to translate:", height=150)

# Define language options (you can add more)
languages = {
    "English": "en",
    "Hindi": "hi",
    "Spanish": "es",
    "French": "fr",
    "German": "de",
    "Kannada": "kn",
    "Telugu": "te",
    "Tamil": "ta"
}

col1, col2 = st.columns(2)
with col1:
    source = st.selectbox("Source Language", list(languages.keys()))
with col2:
    target = st.selectbox("Target Language", list(languages.keys()), index=1)

# ---------- Translate Button ----------
if st.button("🔁 Translate"):
    if text.strip() == "":
        st.warning("Please enter some text to translate.")
    elif source == target:
        st.info("Source and target languages are the same.")
    else:
        try:
            translated = GoogleTranslator(
                source=languages[source],
                target=languages[target]
            ).translate(text)
            st.success("✅ Translation Successful!")
            st.subheader("Translated Text:")
            st.text_area("Output:", translated, height=150)
        except Exception as e:
            st.error(f"Translation failed: {e}")

st.markdown("---")
st.caption("Developed for CodeAlpha Internship — Language Translation Tool")


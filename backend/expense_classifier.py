import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

# Sample data
data = {
    'description': [
        'Walmart groceries', 'Uber ride', 'Netflix subscription', 
        'Electricity bill', 'Dinner at restaurant', 'Amazon purchase', 
        'Gym membership', 'Coffee shop', 'Monthly internet bill'
    ],
    'category': [
        'Groceries', 'Transport', 'Entertainment', 
        'Utilities', 'Dining', 'Shopping', 
        'Health', 'Dining', 'Utilities'
    ]
}

df = pd.read_csv("expenses.csv")


# Split the data into training and test sets
X_train, X_test, y_train, y_test = train_test_split(
    df['description'], df['category'], test_size=0.2, random_state=42
)

# Define a pipeline combining a Tfidf Vectorizer and a Naive Bayes classifier
model = make_pipeline(TfidfVectorizer(), MultinomialNB())

# Train the model
model.fit(X_train, y_train)

# Test the model
predictions = model.predict(X_test)

# Display predictions
# for description, category, prediction in zip(X_test, y_test, predictions):
#     print(f"Description: {description} | Actual: {category} | Predicted: {prediction}")

def categorize_expense(description):
    return model.predict([description])[0]

# Example usage with OCR output
ocr_text = ""  # This would be the text extracted by Tesseract
while(True):
    category = categorize_expense(input("category: "))
    print(f"Predicted Category: {category}")

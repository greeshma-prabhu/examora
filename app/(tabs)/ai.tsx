import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
  Text,
} from 'react-native';
import { Stack } from 'expo-router';

export default function AIScreen() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your Examora AI assistant. I can help you with govt job eligibility, exam patterns, deadlines and more. What would you like to know?"
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const suggestions = [
    'Am I eligible for SSC CGL?',
    'UPSC exam pattern',
    'Banking jobs for graduates',
    'RRB NTPC details',
  ];

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user', content: text.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Dummy AI responses based on keywords
    await new Promise(resolve => setTimeout(resolve, 1000));

    let response = '';
    const lower = text.toLowerCase();

    if (lower.includes('ssc cgl') || lower.includes('cgl')) {
      response = "SSC CGL 2025 is open now!\n\n✓ Vacancies: 17,727 posts\n✓ Eligibility: Any graduate\n✓ Age: 18-32 years (OBC +3, SC/ST +5)\n✓ Deadline: April 21, 2025\n\nExam has 4 stages: Tier I (MCQ), Tier II (MCQ), Tier III (Descriptive), Tier IV (Skill Test). Salary range: ₹25,500 - ₹1,51,100 per month.";
    } else if (lower.includes('upsc') || lower.includes('ias')) {
      response = "UPSC Civil Services 2025:\n\n✓ Vacancies: 1,105 posts\n✓ Eligibility: Any graduate, age 21-32\n✓ Deadline: May 21, 2025\n\n3 stage process:\n1. Prelims (June 2025)\n2. Mains (September 2025)\n3. Interview (Jan 2026)\n\nMost competitive exam in India. Average success rate is 0.1%.";
    } else if (lower.includes('banking') || lower.includes('bank') || lower.includes('ibps') || lower.includes('sbi')) {
      response = "Top Banking Jobs open now:\n\n1. SBI Clerk — 13,735 posts, closes Apr 28\n2. SBI PO — 600 posts, closes May 5\n3. IBPS PO — 3,517 posts, closes Apr 28\n4. IBPS Clerk — 6,128 posts, closes May 12\n\nAll require graduation. Age 20-28 years. Salary ₹20,000 - ₹65,000/month.";
    } else if (lower.includes('eligible') || lower.includes('eligibility')) {
      response = "Based on your profile (Graduate, OBC, Karnataka):\n\n✅ You are eligible for 14 jobs right now including:\n• SSC CGL 2025\n• SBI Clerk 2025\n• IBPS PO 2025\n• RRB NTPC 2025\n• Army Agniveer 2025\n\n⚠️ 3 deadlines close within 7 days!\n\nWant details on any specific exam?";
    } else if (lower.includes('railway') || lower.includes('rrb') || lower.includes('ntpc')) {
      response = "RRB NTPC 2025:\n\n✓ Vacancies: 11,558 posts\n✓ Eligibility: 12th pass or Graduate\n✓ Age: 18-33 years\n✓ Deadline: May 10, 2025\n\nPosts include: Junior Clerk, Accounts Clerk, Junior Time Keeper, Commercial Apprentice.\n\nSalary: ₹19,900 - ₹35,400/month";
    } else {
      response = "I can help you with:\n\n• Job eligibility based on your profile\n• Exam patterns and syllabus\n• Application deadlines\n• Salary and posting details\n• Study tips and strategy\n\nTry asking something like 'Am I eligible for SSC CGL?' or 'Tell me about UPSC exam pattern'";
    }

    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AI Assistant</Text>
          <Text style={styles.headerSubtitle}>
            Ask anything about govt jobs & exams
          </Text>
        </View>

        {/* CHAT MESSAGES - scrollable */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.chatContainer}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd()}
        >
          {messages.map((msg, index) => (
            <View key={index} style={{
              alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '80%',
              marginBottom: 12
            }}>
              {msg.role === 'assistant' && (
                <Text style={styles.aiLabel}>
                  ✦ Examora AI
                </Text>
              )}
              <View style={{
                backgroundColor: msg.role === 'user' ? '#1A2C5B' : 'white',
                padding: 12,
                borderTopLeftRadius: msg.role === 'user' ? 12 : 2,
                borderTopRightRadius: 12,
                borderBottomLeftRadius: 12,
                borderBottomRightRadius: msg.role === 'user' ? 2 : 12,
                borderWidth: msg.role === 'assistant' ? 0.5 : 0,
                borderColor: '#eee'
              }}>
                <Text style={{
                  color: msg.role === 'user' ? 'white' : '#1a1a1a',
                  fontSize: 14,
                  lineHeight: 20
                }}>
                  {msg.content}
                </Text>
              </View>
            </View>
          ))}

          {isLoading && (
            <View style={styles.loadingContainer}>
              <Text style={styles.aiLabel}>
                ✦ Examora AI
              </Text>
              <View style={styles.loadingBubble}>
                <Text style={styles.loadingText}>Thinking...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* QUICK SUGGESTION CHIPS */}
        {messages.length <= 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.suggestionsContainer}
          >
            {suggestions.map((s, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => sendMessage(s)}
                style={styles.suggestionChip}
              >
                <Text style={styles.suggestionText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* INPUT BAR */}
        <View style={styles.inputContainer}>
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask about any exam or job..."
            placeholderTextColor="#aaa"
            style={styles.textInput}
            multiline
          />
          <TouchableOpacity
            onPress={() => sendMessage(inputText)}
            style={styles.sendButton}
          >
            <Text style={styles.sendButtonText}>↑</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1A2C5B',
    padding: 16,
    paddingTop: 20,
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    marginTop: 2,
  },
  chatContainer: {
    flex: 1,
    padding: 16,
  },
  aiLabel: {
    fontSize: 10,
    color: '#888',
    marginBottom: 3,
    marginLeft: 2,
  },
  loadingContainer: {
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  loadingBubble: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#eee',
  },
  loadingText: {
    color: '#888',
    fontSize: 14,
  },
  suggestionsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    maxHeight: 50,
    backgroundColor: 'white',
  },
  suggestionChip: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 0.5,
    borderColor: '#B5D4F4',
  },
  suggestionText: {
    fontSize: 12,
    color: '#185FA5',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'white',
    borderTopWidth: 0.5,
    borderTopColor: '#eee',
    gap: 10,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1a1a1a',
  },
  sendButton: {
    backgroundColor: '#1A2C5B',
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    color: 'white',
    fontSize: 18,
  },
});

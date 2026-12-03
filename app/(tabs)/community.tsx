import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { useState } from 'react';

const posts = [
  {
    id: 1,
    name: 'Rahul K.',
    initials: 'RK',
    avatarBg: '#E6F1FB',
    avatarText: '#185FA5',
    badge: 'Topper',
    time: '2 min ago',
    category: 'SSC CGL',
    hot: true,
    content: 'SSC CGL Tier I expected cutoff for OBC this year? Last year it was 145. With paper being easier this time, thinking it will go up to 152-158. Anyone else feel the same?',
    replies: 24,
    upvotes: 118,
    replyPreview: {
      name: 'Priya S.',
      text: 'I think 150-155 is more realistic. Maths was easier but English was trickier this time 🤔'
    }
  },
  {
    id: 2,
    name: 'Anjali M.',
    initials: 'AM',
    avatarBg: '#EAF3DE',
    avatarText: '#3B6D11',
    badge: null,
    time: '18 min ago',
    category: 'Banking',
    hot: false,
    content: 'Just cleared IBPS PO Prelims!! OBC candidate from Karnataka 🎉 DM me if anyone wants my study schedule — covered it in 3 months working part time.',
    replies: 41,
    upvotes: 203,
    replyPreview: null
  },
  {
    id: 3,
    name: 'Vikram T.',
    initials: 'VT',
    avatarBg: '#EEEDFE',
    avatarText: '#534AB7',
    badge: null,
    time: '1 hr ago',
    category: 'UPSC',
    hot: false,
    content: 'For UPSC CSE 2025 — is Laxmikanth enough for Polity or should I supplement with PYQs separately? On attempt 2, feeling stuck on static GS.',
    replies: 17,
    upvotes: 89,
    replyPreview: {
      name: 'Meera R.',
      text: 'Laxmikanth is enough for basics but PYQs are a must. Last 10 years minimum.'
    }
  },
  {
    id: 4,
    name: 'Suresh P.',
    initials: 'SP',
    avatarBg: '#FAEEDA',
    avatarText: '#854F0B',
    badge: null,
    time: '3 hrs ago',
    category: 'Railways',
    hot: false,
    content: 'RRB NTPC 2025 admit card releasing this week according to official notice. Anyone else getting nervous? This is my 3rd attempt at RRB.',
    replies: 33,
    upvotes: 76,
    replyPreview: {
      name: 'Kavya N.',
      text: 'Same here! 2nd attempt. Fingers crossed for a better score this time 🙏'
    }
  },
  {
    id: 5,
    name: 'Deepa R.',
    initials: 'DR',
    avatarBg: '#FCEBEB',
    avatarText: '#A32D2D',
    badge: 'Topper',
    time: '5 hrs ago',
    category: 'SSC',
    hot: true,
    content: 'Cleared SSC CHSL 2024 with AIR 89! Happy to help anyone with preparation strategy. Drop your questions below. Started prep from zero, no coaching.',
    replies: 67,
    upvotes: 312,
    replyPreview: {
      name: 'Arjun K.',
      text: 'Congratulations! What was your strategy for English section?'
    }
  }
];

export default function CommunityScreen() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <View style={{flex:1, backgroundColor:'#f5f5f5'}}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* HEADER */}
      <View style={{backgroundColor:'#1A2C5B', padding:16, paddingTop:20}}>
        <Text style={{color:'white', fontSize:20, fontWeight:'bold'}}>
          Community
        </Text>
        <Text style={{color:'rgba(255,255,255,0.6)', fontSize:12, marginTop:2}}>
          12,400 aspirants discussing right now
        </Text>
      </View>

      {/* GUEST BANNER */}
      <View style={{backgroundColor:'#EEF2FF', margin:16, marginBottom:0,
        borderRadius:12, padding:12, flexDirection:'row', 
        alignItems:'center', gap:10}}>
        <View style={{backgroundColor:'#B5D4F4', width:36, height:36,
          borderRadius:18, alignItems:'center', justifyContent:'center'}}>
          <Text style={{fontSize:16}}>👤</Text>
        </View>
        <View style={{flex:1}}>
          <Text style={{fontSize:12, color:'#185FA5', fontWeight:'500'}}>
            Browsing as guest
          </Text>
          <Text style={{fontSize:11, color:'#185FA5', opacity:0.8}}>
            Sign up free to ask questions & reply
          </Text>
        </View>
        <TouchableOpacity style={{backgroundColor:'#1A2C5B', 
          paddingHorizontal:12, paddingVertical:6, borderRadius:20}}>
          <Text style={{color:'white', fontSize:11, fontWeight:'500'}}>
            Join
          </Text>
        </TouchableOpacity>
      </View>

      {/* CATEGORY TABS */}
      <View style={{backgroundColor:'white', marginTop:12,
        borderBottomWidth:0.5, borderBottomColor:'#eee'}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={{paddingHorizontal:16, paddingVertical:10}}>
          {['All','SSC','Banking','UPSC','Railways','Defence','State PSC'].map((cat,i) => (
            <TouchableOpacity key={cat}
              onPress={() => setActiveTab(cat)}
              style={{
                paddingHorizontal:14, paddingVertical:6,
                borderRadius:20, marginRight:8,
                backgroundColor: activeTab===cat ? '#1A2C5B' : '#f0f0f0'
              }}>
              <Text style={{
                fontSize:12, fontWeight:'500',
                color: activeTab===cat ? 'white' : '#555'
              }}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* POSTS LIST */}
      <ScrollView style={{flex:1, padding:16}}>
        {posts.map((post) => (
          <View key={post.id} style={{
            backgroundColor:'white', borderRadius:14,
            padding:14, marginBottom:12,
            borderWidth:0.5, borderColor:'#eee'
          }}>
            {/* POST HEADER */}
            <View style={{flexDirection:'row', alignItems:'center', 
              gap:8, marginBottom:10}}>
              <View style={{width:34, height:34, borderRadius:17,
                backgroundColor:post.avatarBg, alignItems:'center',
                justifyContent:'center'}}>
                <Text style={{fontSize:12, fontWeight:'600', 
                  color:post.avatarText}}>
                  {post.initials}
                </Text>
              </View>
              <View style={{flex:1}}>
                <View style={{flexDirection:'row', alignItems:'center', gap:6}}>
                  <Text style={{fontSize:13, fontWeight:'500', color:'#1a1a1a'}}>
                    {post.name}
                  </Text>
                  {post.badge && (
                    <View style={{backgroundColor:'#EAF3DE', 
                      paddingHorizontal:6, paddingVertical:2, borderRadius:4}}>
                      <Text style={{fontSize:9, color:'#3B6D11', fontWeight:'500'}}>
                        {post.badge}
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={{fontSize:10, color:'#888', marginTop:1}}>
                  {post.time} · {post.category}
                </Text>
              </View>
              {post.hot && (
                <View style={{backgroundColor:'#FCEBEB', 
                  paddingHorizontal:7, paddingVertical:3, borderRadius:6}}>
                  <Text style={{fontSize:9, color:'#A32D2D', fontWeight:'500'}}>
                    🔥 Hot
                  </Text>
                </View>
              )}
            </View>

            {/* POST BODY */}
            <Text style={{fontSize:13, color:'#1a1a1a', lineHeight:20, 
              marginBottom:10}}>
              {post.content}
            </Text>

            {/* REPLY PREVIEW */}
            {post.replyPreview && (
              <View style={{backgroundColor:'#f8f8f8', borderRadius:8,
                padding:10, borderLeftWidth:2, borderLeftColor:'#185FA5',
                marginBottom:10}}>
                <Text style={{fontSize:10, color:'#185FA5', 
                  fontWeight:'500', marginBottom:2}}>
                  {post.replyPreview.name} replied
                </Text>
                <Text style={{fontSize:11, color:'#444', lineHeight:16}}>
                  {post.replyPreview.text}
                </Text>
              </View>
            )}

            {/* POST ACTIONS */}
            <View style={{flexDirection:'row', alignItems:'center', gap:16}}>
              <TouchableOpacity style={{flexDirection:'row', 
                alignItems:'center', gap:4}}>
                <Text style={{fontSize:12, color:'#888'}}>
                  💬 {post.replies} replies
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={{flexDirection:'row', 
                alignItems:'center', gap:4}}>
                <Text style={{fontSize:12, color:'#888'}}>
                  ▲ {post.upvotes} upvotes
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={{marginLeft:'auto'}}>
                <Text style={{fontSize:12, color:'#185FA5', fontWeight:'500'}}>
                  Reply ↗
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{height:20}} />
      </ScrollView>

      {/* COMPOSE BAR */}
      <View style={{flexDirection:'row', alignItems:'center', 
        padding:12, backgroundColor:'white',
        borderTopWidth:0.5, borderTopColor:'#eee', gap:10}}>
        <View style={{flex:1, backgroundColor:'#f5f5f5', borderRadius:24,
          paddingHorizontal:16, paddingVertical:11,
          borderWidth:0.5, borderColor:'#e0e0e0'}}>
          <Text style={{fontSize:13, color:'#aaa'}}>
            Ask a question...
          </Text>
        </View>
        <TouchableOpacity style={{backgroundColor:'#1A2C5B',
          paddingHorizontal:14, paddingVertical:10, borderRadius:20}}>
          <Text style={{color:'white', fontSize:12, fontWeight:'500'}}>
            Sign up
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

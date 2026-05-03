// ===== MOCK DATA FOR INSPIRA =====

const TOPICS = [
  { id: 'dsa', name: 'Data Structures', icon: '🏗️', color: '#4ade80', articles: 120, description: 'Arrays, Linked Lists, Trees, Graphs, Heaps, and more.', bg: 'rgba(74,222,128,0.1)' },
  { id: 'algorithms', name: 'Algorithms', icon: '⚡', color: '#fbbf24', articles: 95, description: 'Sorting, Searching, Dynamic Programming, Greedy, Backtracking.', bg: 'rgba(251,191,36,0.1)' },
  { id: 'system-design', name: 'System Design', icon: '🏛️', color: '#a855f7', articles: 45, description: 'Scalability, Load Balancing, Caching, Database Design.', bg: 'rgba(168,85,247,0.1)' },
  { id: 'web-dev', name: 'Web Development', icon: '🌐', color: '#3b82f6', articles: 80, description: 'HTML, CSS, JavaScript, React, Node.js, REST APIs.', bg: 'rgba(59,130,246,0.1)' },
  { id: 'python', name: 'Python', icon: '🐍', color: '#06b6d4', articles: 70, description: 'Core Python, OOP, Libraries, Django, Flask, Data Science.', bg: 'rgba(6,182,212,0.1)' },
  { id: 'databases', name: 'Databases', icon: '🗄️', color: '#ec4899', articles: 40, description: 'SQL, NoSQL, PostgreSQL, MongoDB, Redis, Indexing.', bg: 'rgba(236,72,153,0.1)' },
  { id: 'java', name: 'Java', icon: '☕', color: '#f97316', articles: 65, description: 'Core Java, Collections, Multithreading, Spring Boot.', bg: 'rgba(249,115,22,0.1)' },
  { id: 'cpp', name: 'C++', icon: '⚙️', color: '#8b5cf6', articles: 55, description: 'STL, Pointers, OOP, Templates, Competitive Programming.', bg: 'rgba(139,92,246,0.1)' },
  { id: 'os', name: 'Operating Systems', icon: '🖥️', color: '#14b8a6', articles: 35, description: 'Processes, Threads, Memory Management, Scheduling.', bg: 'rgba(20,184,166,0.1)' },
];

const ARTICLES = [
  { id: 1, title: 'Understanding Time Complexity: A Complete Guide', slug: 'time-complexity-guide', category: 'Algorithms', difficulty: 'easy', tags: ['Big-O', 'Fundamentals'], excerpt: 'Learn how to analyze the efficiency of algorithms using Big-O notation with clear examples and comparisons.', readTime: '8 min', date: '2026-04-28', isPremium: false },
  { id: 2, title: 'Binary Search Trees: Implementation and Operations', slug: 'binary-search-trees', category: 'Data Structures', difficulty: 'medium', tags: ['Trees', 'BST'], excerpt: 'A deep dive into BST operations — insertion, deletion, and traversal with visual explanations and code.', readTime: '12 min', date: '2026-04-26', isPremium: false },
  { id: 3, title: 'Dynamic Programming: From Recursion to Tabulation', slug: 'dynamic-programming', category: 'Algorithms', difficulty: 'hard', tags: ['DP', 'Optimization'], excerpt: 'Master the art of dynamic programming with step-by-step breakdowns of classic problems.', readTime: '15 min', date: '2026-04-25', isPremium: false },
  { id: 4, title: 'System Design: URL Shortener (like bit.ly)', slug: 'system-design-url-shortener', category: 'System Design', difficulty: 'hard', tags: ['System Design', 'Scalability'], excerpt: 'Design a scalable URL shortening service handling millions of requests. Covers hashing, databases, and caching.', readTime: '20 min', date: '2026-04-24', isPremium: true },
  { id: 5, title: 'React Hooks Explained: useState, useEffect & More', slug: 'react-hooks-explained', category: 'Web Development', difficulty: 'medium', tags: ['React', 'JavaScript'], excerpt: 'A practical guide to React Hooks with real-world examples and best practices for functional components.', readTime: '10 min', date: '2026-04-23', isPremium: false },
  { id: 6, title: 'Graph Algorithms: BFS and DFS Explained', slug: 'bfs-dfs-explained', category: 'Algorithms', difficulty: 'medium', tags: ['Graphs', 'BFS', 'DFS'], excerpt: 'Understand Breadth-First Search and Depth-First Search with visual walkthroughs and implementation guides.', readTime: '11 min', date: '2026-04-22', isPremium: false },
  { id: 7, title: 'SQL vs NoSQL: When to Use Which?', slug: 'sql-vs-nosql', category: 'Databases', difficulty: 'easy', tags: ['SQL', 'NoSQL'], excerpt: 'A comprehensive comparison of SQL and NoSQL databases with real-world use cases and performance benchmarks.', readTime: '7 min', date: '2026-04-20', isPremium: false },
  { id: 8, title: 'Advanced Python: Decorators and Generators', slug: 'python-decorators-generators', category: 'Python', difficulty: 'hard', tags: ['Python', 'Advanced'], excerpt: 'Unlock the power of Python decorators and generators for writing cleaner, more efficient code.', readTime: '13 min', date: '2026-04-19', isPremium: true },
];

const PROBLEMS = [
  { id: 1, title: 'Two Sum', difficulty: 'easy', category: 'Arrays', acceptance: '48.2%', solved: true, tags: ['Array', 'Hash Table'] },
  { id: 2, title: 'Reverse Linked List', difficulty: 'easy', category: 'Linked Lists', acceptance: '72.5%', solved: true, tags: ['Linked List'] },
  { id: 3, title: 'Valid Parentheses', difficulty: 'easy', category: 'Stacks', acceptance: '40.1%', solved: false, tags: ['Stack', 'String'] },
  { id: 4, title: 'Merge Two Sorted Lists', difficulty: 'easy', category: 'Linked Lists', acceptance: '61.8%', solved: true, tags: ['Linked List', 'Recursion'] },
  { id: 5, title: 'Longest Substring Without Repeating Characters', difficulty: 'medium', category: 'Strings', acceptance: '33.8%', solved: false, tags: ['String', 'Sliding Window'] },
  { id: 6, title: 'Container With Most Water', difficulty: 'medium', category: 'Arrays', acceptance: '54.3%', solved: false, tags: ['Array', 'Two Pointer'] },
  { id: 7, title: 'Binary Tree Level Order Traversal', difficulty: 'medium', category: 'Trees', acceptance: '62.1%', solved: true, tags: ['Tree', 'BFS'] },
  { id: 8, title: 'Coin Change', difficulty: 'medium', category: 'Dynamic Programming', acceptance: '41.7%', solved: false, tags: ['DP', 'BFS'] },
  { id: 9, title: 'Merge Intervals', difficulty: 'medium', category: 'Arrays', acceptance: '45.9%', solved: false, tags: ['Array', 'Sorting'] },
  { id: 10, title: 'Trapping Rain Water', difficulty: 'hard', category: 'Arrays', acceptance: '58.7%', solved: false, tags: ['Array', 'Two Pointer', 'Stack'] },
  { id: 11, title: 'Word Break', difficulty: 'medium', category: 'Dynamic Programming', acceptance: '45.2%', solved: false, tags: ['DP', 'Trie'] },
  { id: 12, title: 'Median of Two Sorted Arrays', difficulty: 'hard', category: 'Arrays', acceptance: '36.1%', solved: false, tags: ['Array', 'Binary Search'] },
  { id: 13, title: 'Serialize and Deserialize Binary Tree', difficulty: 'hard', category: 'Trees', acceptance: '55.4%', solved: false, tags: ['Tree', 'DFS'] },
  { id: 14, title: 'LRU Cache', difficulty: 'medium', category: 'Design', acceptance: '40.5%', solved: false, tags: ['Hash Table', 'Linked List', 'Design'] },
  { id: 15, title: 'Course Schedule', difficulty: 'medium', category: 'Graphs', acceptance: '45.8%', solved: false, tags: ['Graph', 'Topological Sort'] },
];

const SAMPLE_ARTICLE_CONTENT = `
<h1>Understanding Time Complexity: A Complete Guide</h1>
<div class="article-meta" style="display:flex; gap:16px; margin:16px 0; color:var(--text-secondary); font-size:14px;">
  <span>📅 April 28, 2026</span>
  <span>⏱️ 8 min read</span>
  <span class="badge badge-easy">Easy</span>
</div>

<p>Time complexity is a fundamental concept in computer science that helps us understand how the running time of an algorithm grows relative to the input size. It's the single most important metric when comparing algorithms.</p>

<h2>What is Big-O Notation?</h2>
<p>Big-O notation describes the upper bound of an algorithm's growth rate. It gives us a way to express how fast an algorithm runs as the input gets larger.</p>

<div style="background:var(--bg-tertiary); border:1px solid var(--border-color); border-radius:12px; padding:24px; margin:24px 0;">
<h3 style="color:var(--text-accent); margin-bottom:12px;">Common Time Complexities</h3>
<table style="width:100%; border-collapse:collapse;">
<tr style="border-bottom:1px solid var(--border-color);">
  <th style="text-align:left; padding:8px; color:var(--text-secondary);">Notation</th>
  <th style="text-align:left; padding:8px; color:var(--text-secondary);">Name</th>
  <th style="text-align:left; padding:8px; color:var(--text-secondary);">Example</th>
</tr>
<tr style="border-bottom:1px solid var(--border-color);">
  <td style="padding:8px; font-family:var(--font-mono); color:var(--color-easy);">O(1)</td>
  <td style="padding:8px;">Constant</td>
  <td style="padding:8px;">Array access by index</td>
</tr>
<tr style="border-bottom:1px solid var(--border-color);">
  <td style="padding:8px; font-family:var(--font-mono); color:var(--color-easy);">O(log n)</td>
  <td style="padding:8px;">Logarithmic</td>
  <td style="padding:8px;">Binary Search</td>
</tr>
<tr style="border-bottom:1px solid var(--border-color);">
  <td style="padding:8px; font-family:var(--font-mono); color:var(--color-medium);">O(n)</td>
  <td style="padding:8px;">Linear</td>
  <td style="padding:8px;">Linear Search</td>
</tr>
<tr style="border-bottom:1px solid var(--border-color);">
  <td style="padding:8px; font-family:var(--font-mono); color:var(--color-medium);">O(n log n)</td>
  <td style="padding:8px;">Linearithmic</td>
  <td style="padding:8px;">Merge Sort</td>
</tr>
<tr>
  <td style="padding:8px; font-family:var(--font-mono); color:var(--color-hard);">O(n²)</td>
  <td style="padding:8px;">Quadratic</td>
  <td style="padding:8px;">Bubble Sort</td>
</tr>
</table>
</div>

<h2>Analyzing Simple Loops</h2>
<p>The simplest way to understand time complexity is by counting how many times the basic operation runs.</p>

<pre style="background:var(--bg-input); border:1px solid var(--border-color); border-radius:10px; padding:20px; overflow-x:auto; margin:16px 0;"><code style="font-family:var(--font-mono); font-size:14px; color:var(--text-accent);">// O(n) — Linear Time
function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// O(n²) — Quadratic Time
function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}</code></pre>

<h2>Key Takeaways</h2>
<ul style="padding-left:20px; margin:16px 0;">
  <li style="margin-bottom:8px; color:var(--text-secondary);">✅ Always analyze the <strong style="color:var(--text-primary);">worst case</strong> unless stated otherwise.</li>
  <li style="margin-bottom:8px; color:var(--text-secondary);">✅ Drop constants and lower-order terms: O(2n + 5) → O(n).</li>
  <li style="margin-bottom:8px; color:var(--text-secondary);">✅ Nested loops typically multiply: O(n) × O(n) = O(n²).</li>
  <li style="margin-bottom:8px; color:var(--text-secondary);">✅ Sequential operations add: O(n) + O(m) = O(n + m).</li>
</ul>

<div style="background:rgba(47,141,70,0.1); border:1px solid rgba(47,141,70,0.2); border-radius:12px; padding:20px; margin:24px 0;">
  <strong style="color:var(--text-accent);">💡 Pro Tip:</strong>
  <span style="color:var(--text-secondary);"> Practice identifying the time complexity of every function you write. It becomes second nature with experience.</span>
</div>
`;

// Code templates for the editor
const CODE_TEMPLATES = {
  javascript: `// Welcome to Inspira Code Editor
// Write your JavaScript code here

function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
}

// Test
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]`,

  python: `# Welcome to Inspira Code Editor
# Write your Python code here

def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

# Test
print(two_sum([2, 7, 11, 15], 9))  # [0, 1]`,

  cpp: `// Welcome to Inspira Code Editor
// Write your C++ code here

#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> map;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (map.count(complement)) {
            return {map[complement], i};
        }
        map[nums[i]] = i;
    }
    return {};
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    auto result = twoSum(nums, 9);
    cout << "[" << result[0] << ", " << result[1] << "]" << endl;
    return 0;
}`,

  java: `// Welcome to Inspira Code Editor
// Write your Java code here

import java.util.*;

public class Main {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[]{map.get(complement), i};
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        int[] result = twoSum(new int[]{2, 7, 11, 15}, 9);
        System.out.println("[" + result[0] + ", " + result[1] + "]");
    }
}`
};

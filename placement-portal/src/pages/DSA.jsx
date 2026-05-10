import { useState } from 'react'
import { trackDSA } from '../utils/tracker'

const topics = ['Arrays', 'Strings', 'Linked List', 'Trees', 'Dynamic Programming', 'Sorting', 'Recursion', 'Graphs', 'Binary Search', 'Stack & Queue', 'Hashing', 'Two Pointers', 'Backtracking']

const defaultStarterCode = {
    python: '# Write your solution here\n\nclass Solution:\n    def solve(self):\n        pass\n',
    javascript: '// Write your solution here\n\nvar solve = function() {\n    \n};\n',
    java: '// Write your solution here\npublic class Main {\n    public static void main(String[] args) {\n        \n    }\n}\n',
    cpp: '// Write your solution here\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n',
    c: '// Write your solution here\n#include <stdio.h>\n\nint main() {\n    \n    return 0;\n}\n',
}

const problems = {
    Arrays: [
        {
            id: 1, title: 'Two Sum', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/two-sum/',
            description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
            examples: [
                { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
                { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: '' },
                { input: 'nums = [3,3], target = 6', output: '[0,1]', explanation: '' },
            ],
            constraints: ['2 <= nums.length <= 10⁴', '-10⁹ <= nums[i] <= 10⁹', '-10⁹ <= target <= 10⁹', 'Only one valid answer exists.'],
            hint: 'Use a hashmap to store complement values.',
            solution: 'Loop through array, for each num check if (target - num) exists in map. If yes return indices, else add to map.',
            testCases: [{ input: '[2,7,11,15]\n9', expected: '0 1' }, { input: '[3,2,4]\n6', expected: '1 2' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        pass\n',
                javascript: '/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(nums, target) {\n    \n};\n',
                java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        \n    }\n};\n',
                c: 'int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    \n}\n',
            }
        },
        {
            id: 2, title: 'Maximum Subarray', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/maximum-subarray/',
            description: 'Given an integer array nums, find the subarray with the largest sum, and return its sum.',
            examples: [
                { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6', explanation: 'The subarray [4,-1,2,1] has the largest sum 6.' },
                { input: 'nums = [1]', output: '1', explanation: '' },
                { input: 'nums = [5,4,-1,7,8]', output: '23', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 10⁵', '-10⁴ <= nums[i] <= 10⁴'],
            hint: "Think about Kadane's algorithm.",
            solution: 'Keep track of currentSum and maxSum. If currentSum < 0, reset to 0. Update maxSum at each step.',
            testCases: [{ input: '[-2,1,-3,4,-1,2,1,-5,4]', expected: '6' }, { input: '[1]', expected: '1' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def maxSubArray(self, nums: List[int]) -> int:\n        pass\n',
                javascript: '/**\n * @param {number[]} nums\n * @return {number}\n */\nvar maxSubArray = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public int maxSubArray(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int maxSubArray(int* nums, int numsSize) {\n    \n}\n',
            }
        },
        {
            id: 3, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
            description: 'You are given an array prices where prices[i] is the price of a given stock on the ith day.\n\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.',
            examples: [
                { input: 'prices = [7,1,5,3,6,4]', output: '5', explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.' },
                { input: 'prices = [7,6,4,3,1]', output: '0', explanation: 'No transactions are done and the max profit = 0.' },
            ],
            constraints: ['1 <= prices.length <= 10⁵', '0 <= prices[i] <= 10⁴'],
            hint: 'Track the minimum price seen so far.',
            solution: 'Loop through prices. Track minPrice and maxProfit. At each step: maxProfit = max(maxProfit, price - minPrice).',
            testCases: [{ input: '[7,1,5,3,6,4]', expected: '5' }, { input: '[7,6,4,3,1]', expected: '0' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def maxProfit(self, prices: List[int]) -> int:\n        pass\n',
                javascript: '/**\n * @param {number[]} prices\n * @return {number}\n */\nvar maxProfit = function(prices) {\n    \n};\n',
                java: 'class Solution {\n    public int maxProfit(int[] prices) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        \n    }\n};\n',
                c: 'int maxProfit(int* prices, int pricesSize) {\n    \n}\n',
            }
        },
        {
            id: 4, title: 'Product of Array Except Self', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/product-of-array-except-self/',
            description: 'Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].\n\nThe product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.\n\nYou must write an algorithm that runs in O(n) time and without using the division operation.',
            examples: [
                { input: 'nums = [1,2,3,4]', output: '[24,12,8,6]', explanation: '' },
                { input: 'nums = [-1,1,0,-3,3]', output: '[0,0,9,0,0]', explanation: '' },
            ],
            constraints: ['2 <= nums.length <= 10⁵', '-30 <= nums[i] <= 30', 'The product of any prefix or suffix is guaranteed to fit in a 32-bit integer.'],
            hint: 'Use prefix and suffix product arrays.',
            solution: 'Create prefix array (product of all elements to the left) and suffix array (product to the right). Multiply them.',
            testCases: [{ input: '[1,2,3,4]', expected: '24 12 8 6' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def productExceptSelf(self, nums: List[int]) -> List[int]:\n        pass\n',
                javascript: '/**\n * @param {number[]} nums\n * @return {number[]}\n */\nvar productExceptSelf = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int* productExceptSelf(int* nums, int numsSize, int* returnSize) {\n    \n}\n',
            }
        },
        {
            id: 5, title: 'Find the Duplicate Number', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/find-the-duplicate-number/',
            description: 'Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive.\n\nThere is only one repeated number in nums, return this repeated number.\n\nYou must solve the problem without modifying the array nums and uses only constant extra space.',
            examples: [
                { input: 'nums = [1,3,4,2,2]', output: '2', explanation: '' },
                { input: 'nums = [3,1,3,4,2]', output: '3', explanation: '' },
            ],
            constraints: ['1 <= n <= 10⁵', 'nums.length == n + 1', '1 <= nums[i] <= n', 'All the integers in nums appear only once except for precisely one integer which appears two or more times.'],
            hint: "Use Floyd's cycle detection algorithm.",
            solution: "Treat array as linked list. Use slow and fast pointer to find cycle entry point which is the duplicate.",
            testCases: [{ input: '[1,3,4,2,2]', expected: '2' }, { input: '[3,1,3,4,2]', expected: '3' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def findDuplicate(self, nums: List[int]) -> int:\n        pass\n',
                javascript: '/**\n * @param {number[]} nums\n * @return {number}\n */\nvar findDuplicate = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public int findDuplicate(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int findDuplicate(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int findDuplicate(int* nums, int numsSize) {\n    \n}\n',
            }
        },
        {
            id: 6, title: 'Rotate Array', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/rotate-array/',
            description: 'Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.',
            examples: [
                { input: 'nums = [1,2,3,4,5,6,7], k = 3', output: '[5,6,7,1,2,3,4]', explanation: 'Rotate 1 step: [7,1,2,3,4,5,6]. Rotate 2 steps: [6,7,1,2,3,4,5]. Rotate 3 steps: [5,6,7,1,2,3,4].' },
                { input: 'nums = [-1,-100,3,99], k = 2', output: '[3,99,-1,-100]', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 10⁵', '-2³¹ <= nums[i] <= 2³¹ - 1', '0 <= k <= 10⁵'],
            hint: 'Try reversing parts of the array.',
            solution: 'Reverse entire array, then reverse first k elements, then reverse remaining elements.',
            testCases: [{ input: '7\n1 2 3 4 5 6 7\n3', expected: '5 6 7 1 2 3 4' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def rotate(self, nums: List[int], k: int) -> None:\n        """\n        Do not return anything, modify nums in-place instead.\n        """\n        pass\n',
                javascript: '/**\n * @param {number[]} nums\n * @param {number} k\n * @return {void}\n */\nvar rotate = function(nums, k) {\n    \n};\n',
                java: 'class Solution {\n    public void rotate(int[] nums, int k) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        \n    }\n};\n',
                c: 'void rotate(int* nums, int numsSize, int k) {\n    \n}\n',
            }
        },
    ],
    Strings: [
        {
            id: 7, title: 'Valid Palindrome', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/valid-palindrome/',
            description: 'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.\n\nGiven a string s, return true if it is a palindrome, or false otherwise.',
            examples: [
                { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: '"amanaplanacanalpanama" is a palindrome.' },
                { input: 's = "race a car"', output: 'false', explanation: '"raceacar" is not a palindrome.' },
                { input: 's = " "', output: 'true', explanation: 's is an empty string "" after removing non-alphanumeric characters. Since an empty string reads the same forward and backward, it is a palindrome.' },
            ],
            constraints: ['1 <= s.length <= 2 * 10⁵', 's consists only of printable ASCII characters.'],
            hint: 'Use two pointers from both ends.',
            solution: 'Use two pointers. Skip non-alphanumeric chars. Compare chars from both ends moving inward.',
            testCases: [{ input: 'A man, a plan, a canal: Panama', expected: 'true' }, { input: 'race a car', expected: 'false' }],
            starterCode: {
                python: 'class Solution:\n    def isPalindrome(self, s: str) -> bool:\n        pass\n',
                javascript: '/**\n * @param {string} s\n * @return {boolean}\n */\nvar isPalindrome = function(s) {\n    \n};\n',
                java: 'class Solution {\n    public boolean isPalindrome(String s) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    bool isPalindrome(string s) {\n        \n    }\n};\n',
                c: 'bool isPalindrome(char* s) {\n    \n}\n',
            }
        },
        {
            id: 8, title: 'Valid Anagram', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/valid-anagram/',
            description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.\n\nAn Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.',
            examples: [
                { input: 's = "anagram", t = "nagaram"', output: 'true', explanation: '' },
                { input: 's = "rat", t = "car"', output: 'false', explanation: '' },
            ],
            constraints: ['1 <= s.length, t.length <= 5 * 10⁴', 's and t consist of lowercase English letters.'],
            hint: 'Sort both strings or use a frequency map.',
            solution: 'Sort both strings and compare, or use a character frequency map.',
            testCases: [{ input: 'anagram\nnagaram', expected: 'true' }, { input: 'rat\ncar', expected: 'false' }],
            starterCode: {
                python: 'class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        pass\n',
                javascript: '/**\n * @param {string} s\n * @param {string} t\n * @return {boolean}\n */\nvar isAnagram = function(s, t) {\n    \n};\n',
                java: 'class Solution {\n    public boolean isAnagram(String s, String t) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        \n    }\n};\n',
                c: 'bool isAnagram(char* s, char* t) {\n    \n}\n',
            }
        },
        {
            id: 9, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
            description: 'Given a string s, find the length of the longest substring without repeating characters.',
            examples: [
                { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
                { input: 's = "bbbbb"', output: '1', explanation: 'The answer is "b", with the length of 1.' },
                { input: 's = "pwwkew"', output: '3', explanation: 'The answer is "wke", with the length of 3.' },
            ],
            constraints: ['0 <= s.length <= 5 * 10⁴', 's consists of English letters, digits, symbols and spaces.'],
            hint: 'Use sliding window with a set.',
            solution: "Use sliding window. Keep a set of current chars. Move right pointer and if char exists, move left pointer until it's removed.",
            testCases: [{ input: 'abcabcbb', expected: '3' }, { input: 'bbbbb', expected: '1' }],
            starterCode: {
                python: 'class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        pass\n',
                javascript: '/**\n * @param {string} s\n * @return {number}\n */\nvar lengthOfLongestSubstring = function(s) {\n    \n};\n',
                java: 'class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        \n    }\n};\n',
                c: 'int lengthOfLongestSubstring(char* s) {\n    \n}\n',
            }
        },
        {
            id: 10, title: 'Longest Common Prefix', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/longest-common-prefix/',
            description: 'Write a function to find the longest common prefix string amongst an array of strings.\n\nIf there is no common prefix, return an empty string "".',
            examples: [
                { input: 'strs = ["flower","flow","flight"]', output: '"fl"', explanation: '' },
                { input: 'strs = ["dog","racecar","car"]', output: '""', explanation: 'There is no common prefix among the input strings.' },
            ],
            constraints: ['1 <= strs.length <= 200', '0 <= strs[i].length <= 200', 'strs[i] consists of only lowercase English letters.'],
            hint: 'Compare character by character.',
            solution: 'Take first string as reference. For each character, check if all strings have the same character at that position.',
            testCases: [{ input: 'flower\nflow\nflight', expected: 'fl' }, { input: 'dog\nracecar\ncar', expected: '' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def longestCommonPrefix(self, strs: List[str]) -> str:\n        pass\n',
                javascript: '/**\n * @param {string[]} strs\n * @return {string}\n */\nvar longestCommonPrefix = function(strs) {\n    \n};\n',
                java: 'class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        \n    }\n};\n',
                c: 'char* longestCommonPrefix(char** strs, int strsSize) {\n    \n}\n',
            }
        },
        {
            id: 11, title: 'Valid Parentheses', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/valid-parentheses/',
            description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
            examples: [
                { input: 's = "()"', output: 'true', explanation: '' },
                { input: 's = "()[]{}"', output: 'true', explanation: '' },
                { input: 's = "(]"', output: 'false', explanation: '' },
            ],
            constraints: ['1 <= s.length <= 10⁴', "s consists of parentheses only '()[]{}'."],
            hint: 'Use a stack.',
            solution: 'Push opening brackets onto stack. For closing brackets, check if top of stack is matching opening bracket.',
            testCases: [{ input: '()', expected: 'true' }, { input: '()[]{} ', expected: 'true' }, { input: '(]', expected: 'false' }],
            starterCode: {
                python: 'class Solution:\n    def isValid(self, s: str) -> bool:\n        pass\n',
                javascript: '/**\n * @param {string} s\n * @return {boolean}\n */\nvar isValid = function(s) {\n    \n};\n',
                java: 'class Solution {\n    public boolean isValid(String s) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    bool isValid(string s) {\n        \n    }\n};\n',
                c: 'bool isValid(char* s) {\n    \n}\n',
            }
        },
        {
            id: 12, title: 'Roman to Integer', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/roman-to-integer/',
            description: 'Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M.\n\nGiven a roman numeral, convert it to an integer.',
            examples: [
                { input: 's = "III"', output: '3', explanation: 'III = 3.' },
                { input: 's = "LVIII"', output: '58', explanation: 'L = 50, V= 5, III = 3.' },
                { input: 's = "MCMXCIV"', output: '1994', explanation: 'M = 1000, CM = 900, XC = 90 and IV = 4.' },
            ],
            constraints: ['1 <= s.length <= 15', 's contains only the characters (I, V, X, L, C, D, M).', 'It is guaranteed that s is a valid roman numeral in the range [1, 3999].'],
            hint: 'Process from right to left.',
            solution: 'Map each symbol to value. If current value is less than next value, subtract it. Otherwise add it.',
            testCases: [{ input: 'III', expected: '3' }, { input: 'MCMXCIV', expected: '1994' }],
            starterCode: {
                python: 'class Solution:\n    def romanToInt(self, s: str) -> int:\n        pass\n',
                javascript: '/**\n * @param {string} s\n * @return {number}\n */\nvar romanToInt = function(s) {\n    \n};\n',
                java: 'class Solution {\n    public int romanToInt(String s) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int romanToInt(string s) {\n        \n    }\n};\n',
                c: 'int romanToInt(char* s) {\n    \n}\n',
            }
        },
    ],
    'Linked List': [
        {
            id: 13, title: 'Reverse Linked List', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/reverse-linked-list/',
            description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.',
            examples: [
                { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]', explanation: '' },
                { input: 'head = [1,2]', output: '[2,1]', explanation: '' },
                { input: 'head = []', output: '[]', explanation: '' },
            ],
            constraints: ['The number of nodes in the list is the range [0, 5000].', '-5000 <= Node.val <= 5000'],
            hint: 'Use three pointers: prev, curr, next.',
            solution: 'Iterate through list. For each node, save next, point current to prev, move prev to current, move current to next.',
            testCases: [{ input: '1 2 3 4 5', expected: '5 4 3 2 1' }],
            starterCode: {
                python: '# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def reverseList(self, head):\n        pass\n',
                javascript: '/**\n * Definition for singly-linked list.\n * function ListNode(val, next) {\n *     this.val = (val===undefined ? 0 : val)\n *     this.next = (next===undefined ? null : next)\n * }\n */\nvar reverseList = function(head) {\n    \n};\n',
                java: '/**\n * Definition for singly-linked list.\n * public class ListNode {\n *     int val;\n *     ListNode next;\n *     ListNode() {}\n *     ListNode(int val) { this.val = val; }\n *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }\n * }\n */\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        \n    }\n}\n',
                cpp: '/**\n * Definition for singly-linked list.\n * struct ListNode {\n *     int val;\n *     ListNode *next;\n *     ListNode() : val(0), next(nullptr) {}\n *     ListNode(int x) : val(x), next(nullptr) {}\n *     ListNode(int x, ListNode *next) : val(x), next(next) {}\n * };\n */\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        \n    }\n};\n',
                c: 'struct ListNode* reverseList(struct ListNode* head) {\n    \n}\n',
            }
        },
        {
            id: 14, title: 'Linked List Cycle', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/linked-list-cycle/',
            description: 'Given head, the head of a linked list, determine if the linked list has a cycle in it.\n\nThere is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.\n\nReturn true if there is a cycle in the linked list. Otherwise, return false.',
            examples: [
                { input: 'head = [3,2,0,-4], pos = 1', output: 'true', explanation: 'There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).' },
                { input: 'head = [1,2], pos = 0', output: 'true', explanation: '' },
                { input: 'head = [1], pos = -1', output: 'false', explanation: 'There is no cycle in the linked list.' },
            ],
            constraints: ['The number of the nodes in the list is in the range [0, 10⁴].', '-10⁵ <= Node.val <= 10⁵', 'pos is -1 or a valid index in the linked-list.'],
            hint: "Use Floyd's slow and fast pointer algorithm.",
            solution: 'Use two pointers. Slow moves 1 step, fast moves 2 steps. If they meet, there is a cycle.',
            testCases: [{ input: 'no cycle list: 1 2 3 4', expected: 'false' }],
            starterCode: {
                python: '# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, x):\n#         self.val = x\n#         self.next = None\n\nclass Solution:\n    def hasCycle(self, head) -> bool:\n        pass\n',
                javascript: 'var hasCycle = function(head) {\n    \n};\n',
                java: 'public class Solution {\n    public boolean hasCycle(ListNode head) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    bool hasCycle(ListNode *head) {\n        \n    }\n};\n',
                c: 'bool hasCycle(struct ListNode *head) {\n    \n}\n',
            }
        },
        {
            id: 15, title: 'Merge Two Sorted Lists', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/merge-two-sorted-lists/',
            description: 'You are given the heads of two sorted linked lists list1 and list2.\n\nMerge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.\n\nReturn the head of the merged linked list.',
            examples: [
                { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]', explanation: '' },
                { input: 'list1 = [], list2 = []', output: '[]', explanation: '' },
                { input: 'list1 = [], list2 = [0]', output: '[0]', explanation: '' },
            ],
            constraints: ['The number of nodes in both lists is in the range [0, 50].', '-100 <= Node.val <= 100', 'Both list1 and list2 are sorted in non-decreasing order.'],
            hint: 'Use a dummy node.',
            solution: 'Use a dummy node. Compare heads of both lists, attach smaller one, advance that pointer. Repeat until done.',
            testCases: [{ input: '1 2 4\n1 3 4', expected: '1 1 2 3 4 4' }],
            starterCode: {
                python: '# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def mergeTwoLists(self, list1, list2):\n        pass\n',
                javascript: 'var mergeTwoLists = function(list1, list2) {\n    \n};\n',
                java: 'class Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n        \n    }\n};\n',
                c: 'struct ListNode* mergeTwoLists(struct ListNode* list1, struct ListNode* list2) {\n    \n}\n',
            }
        },
        {
            id: 16, title: 'Remove Nth Node From End of List', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/',
            description: 'Given the head of a linked list, remove the nth node from the end of the list and return its head.',
            examples: [
                { input: 'head = [1,2,3,4,5], n = 2', output: '[1,2,3,5]', explanation: '' },
                { input: 'head = [1], n = 1', output: '[]', explanation: '' },
                { input: 'head = [1,2], n = 1', output: '[1]', explanation: '' },
            ],
            constraints: ['The number of nodes in the list is sz.', '1 <= sz <= 30', '0 <= Node.val <= 100', '1 <= n <= sz'],
            hint: 'Use two pointers with n gap between them.',
            solution: 'Move fast pointer n steps ahead. Then move both until fast reaches end. Remove node at slow.next.',
            testCases: [{ input: '1 2 3 4 5\n2', expected: '1 2 3 5' }],
            starterCode: {
                python: '# Definition for singly-linked list.\n# class ListNode:\n#     def __init__(self, val=0, next=None):\n#         self.val = val\n#         self.next = next\n\nclass Solution:\n    def removeNthFromEnd(self, head, n: int):\n        pass\n',
                javascript: 'var removeNthFromEnd = function(head, n) {\n    \n};\n',
                java: 'class Solution {\n    public ListNode removeNthFromEnd(ListNode head, int n) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    ListNode* removeNthFromEnd(ListNode* head, int n) {\n        \n    }\n};\n',
                c: 'struct ListNode* removeNthFromEnd(struct ListNode* head, int n) {\n    \n}\n',
            }
        },
    ],
    Trees: [
        {
            id: 17, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
            description: "Given the root of a binary tree, return its maximum depth.\n\nA binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
            examples: [
                { input: 'root = [3,9,20,null,null,15,7]', output: '3', explanation: '' },
                { input: 'root = [1,null,2]', output: '2', explanation: '' },
            ],
            constraints: ['The number of nodes in the tree is in the range [0, 10⁴].', '-100 <= Node.val <= 100'],
            hint: 'Use recursion.',
            solution: 'Return 1 + max(maxDepth(left), maxDepth(right)). Base case: return 0 if node is null.',
            testCases: [{ input: '3 9 20 null null 15 7', expected: '3' }],
            starterCode: {
                python: '# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def maxDepth(self, root) -> int:\n        pass\n',
                javascript: 'var maxDepth = function(root) {\n    \n};\n',
                java: 'class Solution {\n    public int maxDepth(TreeNode root) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int maxDepth(TreeNode* root) {\n        \n    }\n};\n',
                c: 'int maxDepth(struct TreeNode* root) {\n    \n}\n',
            }
        },
        {
            id: 18, title: 'Invert Binary Tree', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/invert-binary-tree/',
            description: 'Given the root of a binary tree, invert the tree, and return its root.',
            examples: [
                { input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]', explanation: '' },
                { input: 'root = [2,1,3]', output: '[2,3,1]', explanation: '' },
                { input: 'root = []', output: '[]', explanation: '' },
            ],
            constraints: ['The number of nodes in the tree is in the range [0, 100].', '-100 <= Node.val <= 100'],
            hint: 'Swap left and right children recursively.',
            solution: 'For each node, swap its left and right children. Recursively invert left and right subtrees.',
            testCases: [{ input: '4 2 7 1 3 6 9', expected: '4 7 2 9 6 3 1' }],
            starterCode: {
                python: '# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def invertTree(self, root):\n        pass\n',
                javascript: 'var invertTree = function(root) {\n    \n};\n',
                java: 'class Solution {\n    public TreeNode invertTree(TreeNode root) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    TreeNode* invertTree(TreeNode* root) {\n        \n    }\n};\n',
                c: 'struct TreeNode* invertTree(struct TreeNode* root) {\n    \n}\n',
            }
        },
        {
            id: 19, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
            description: 'Given the root of a binary tree, return the level order traversal of its nodes values (i.e., from left to right, level by level).',
            examples: [
                { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]', explanation: '' },
                { input: 'root = [1]', output: '[[1]]', explanation: '' },
                { input: 'root = []', output: '[]', explanation: '' },
            ],
            constraints: ['The number of nodes in the tree is in the range [0, 2000].', '-1000 <= Node.val <= 1000'],
            hint: 'Use a queue (BFS).',
            solution: 'Use a queue. Enqueue root. For each level, process all nodes in queue and enqueue their children.',
            testCases: [{ input: '3 9 20 null null 15 7', expected: '3\n9 20\n15 7' }],
            starterCode: {
                python: 'from typing import List, Optional\n\n# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def levelOrder(self, root) -> List[List[int]]:\n        pass\n',
                javascript: 'var levelOrder = function(root) {\n    \n};\n',
                java: 'class Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        \n    }\n};\n',
                c: 'int** levelOrder(struct TreeNode* root, int* returnSize, int** returnColumnSizes) {\n    \n}\n',
            }
        },
        {
            id: 20, title: 'Validate Binary Search Tree', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/validate-binary-search-tree/',
            description: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST).\n\nA valid BST is defined as follows:\n- The left subtree of a node contains only nodes with keys less than the nodes key.\n- The right subtree of a node contains only nodes with keys greater than the nodes key.\n- Both the left and right subtrees must also be binary search trees.',
            examples: [
                { input: 'root = [2,1,3]', output: 'true', explanation: '' },
                { input: 'root = [5,1,4,null,null,3,6]', output: 'false', explanation: "The root node's value is 5 but its right child's value is 4." },
            ],
            constraints: ['The number of nodes in the tree is in the range [1, 10⁴].', '-2³¹ <= Node.val <= 2³¹ - 1'],
            hint: 'Pass min and max bounds recursively.',
            solution: 'For each node, check if value is within (min, max) range. Left subtree: max=node.val. Right subtree: min=node.val.',
            testCases: [{ input: '2 1 3', expected: 'true' }, { input: '5 1 4 null null 3 6', expected: 'false' }],
            starterCode: {
                python: '# Definition for a binary tree node.\n# class TreeNode:\n#     def __init__(self, val=0, left=None, right=None):\n#         self.val = val\n#         self.left = left\n#         self.right = right\n\nclass Solution:\n    def isValidBST(self, root) -> bool:\n        pass\n',
                javascript: 'var isValidBST = function(root) {\n    \n};\n',
                java: 'class Solution {\n    public boolean isValidBST(TreeNode root) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    bool isValidBST(TreeNode* root) {\n        \n    }\n};\n',
                c: 'bool isValidBST(struct TreeNode* root) {\n    \n}\n',
            }
        },
    ],
    'Dynamic Programming': [
        {
            id: 21, title: 'Fibonacci Number', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/fibonacci-number/',
            description: 'The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1.\n\nGiven n, calculate F(n).',
            examples: [
                { input: 'n = 2', output: '1', explanation: 'F(2) = F(1) + F(0) = 1 + 0 = 1.' },
                { input: 'n = 3', output: '2', explanation: 'F(3) = F(2) + F(1) = 1 + 1 = 2.' },
                { input: 'n = 4', output: '3', explanation: 'F(4) = F(3) + F(2) = 2 + 1 = 3.' },
            ],
            constraints: ['0 <= n <= 30'],
            hint: 'Store previously computed values.',
            solution: 'Use bottom-up DP. Create array dp[] where dp[i] = dp[i-1] + dp[i-2]. Return dp[n].',
            testCases: [{ input: '4', expected: '3' }, { input: '10', expected: '55' }],
            starterCode: {
                python: 'class Solution:\n    def fib(self, n: int) -> int:\n        pass\n',
                javascript: 'var fib = function(n) {\n    \n};\n',
                java: 'class Solution {\n    public int fib(int n) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int fib(int n) {\n        \n    }\n};\n',
                c: 'int fib(int n) {\n    \n}\n',
            }
        },
        {
            id: 22, title: 'Climbing Stairs', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/climbing-stairs/',
            description: "You are climbing a staircase. It takes n steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
            examples: [
                { input: 'n = 2', output: '2', explanation: 'There are two ways to climb to the top. 1. 1 step + 1 step. 2. 2 steps.' },
                { input: 'n = 3', output: '3', explanation: 'There are three ways to climb to the top. 1. 1+1+1. 2. 1+2. 3. 2+1.' },
            ],
            constraints: ['1 <= n <= 45'],
            hint: 'Similar to Fibonacci.',
            solution: 'dp[i] = dp[i-1] + dp[i-2]. Base cases: dp[1]=1, dp[2]=2.',
            testCases: [{ input: '2', expected: '2' }, { input: '3', expected: '3' }],
            starterCode: {
                python: 'class Solution:\n    def climbStairs(self, n: int) -> int:\n        pass\n',
                javascript: 'var climbStairs = function(n) {\n    \n};\n',
                java: 'class Solution {\n    public int climbStairs(int n) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int climbStairs(int n) {\n        \n    }\n};\n',
                c: 'int climbStairs(int n) {\n    \n}\n',
            }
        },
        {
            id: 23, title: 'Coin Change', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/coin-change/',
            description: 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.\n\nReturn the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.\n\nYou may assume that you have an infinite number of each kind of coin.',
            examples: [
                { input: 'coins = [1,5,6,9], amount = 11', output: '2', explanation: '11 = 5 + 6' },
                { input: 'coins = [2], amount = 3', output: '-1', explanation: '' },
                { input: 'coins = [1], amount = 0', output: '0', explanation: '' },
            ],
            constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2³¹ - 1', '0 <= amount <= 10⁴'],
            hint: 'Use bottom-up DP with amount as index.',
            solution: 'dp[i] = min coins to make amount i. For each coin, dp[i] = min(dp[i], dp[i-coin] + 1).',
            testCases: [{ input: '[1,5,6,9]\n11', expected: '2' }, { input: '[2]\n3', expected: '-1' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def coinChange(self, coins: List[int], amount: int) -> int:\n        pass\n',
                javascript: 'var coinChange = function(coins, amount) {\n    \n};\n',
                java: 'class Solution {\n    public int coinChange(int[] coins, int amount) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        \n    }\n};\n',
                c: 'int coinChange(int* coins, int coinsSize, int amount) {\n    \n}\n',
            }
        },
        {
            id: 24, title: 'Longest Common Subsequence', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/longest-common-subsequence/',
            description: 'Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.\n\nA subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.',
            examples: [
                { input: 'text1 = "abcde", text2 = "ace"', output: '3', explanation: 'The longest common subsequence is "ace" and its length is 3.' },
                { input: 'text1 = "abc", text2 = "abc"', output: '3', explanation: 'The longest common subsequence is "abc" and its length is 3.' },
                { input: 'text1 = "abc", text2 = "def"', output: '0', explanation: 'There is no such common subsequence, so the result is 0.' },
            ],
            constraints: ['1 <= text1.length, text2.length <= 1000', 'text1 and text2 consist of only lowercase English characters.'],
            hint: 'Use 2D DP table.',
            solution: 'If chars match: dp[i][j] = dp[i-1][j-1] + 1. Else: dp[i][j] = max(dp[i-1][j], dp[i][j-1]).',
            testCases: [{ input: 'abcde\nace', expected: '3' }, { input: 'abc\nabc', expected: '3' }],
            starterCode: {
                python: 'class Solution:\n    def longestCommonSubsequence(self, text1: str, text2: str) -> int:\n        pass\n',
                javascript: 'var longestCommonSubsequence = function(text1, text2) {\n    \n};\n',
                java: 'class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int longestCommonSubsequence(string text1, string text2) {\n        \n    }\n};\n',
                c: 'int longestCommonSubsequence(char* text1, char* text2) {\n    \n}\n',
            }
        },
    ],
    Sorting: [
        {
            id: 25, title: 'Sort an Array (Bubble Sort)', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/sort-an-array/',
            description: 'Given an array of integers nums, sort the array in ascending order using Bubble Sort and return it.\n\nYou must solve the problem without using any built-in functions in O(nlog(n)) time complexity and with the smallest space complexity possible.',
            examples: [
                { input: 'nums = [5,2,3,1]', output: '[1,2,3,5]', explanation: '' },
                { input: 'nums = [5,1,1,2,0,0]', output: '[0,0,1,1,2,5]', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 5 * 10⁴', '-5 * 10⁴ <= nums[i] <= 5 * 10⁴'],
            hint: 'Compare adjacent elements and swap.',
            solution: 'Nested loop. Inner loop compares arr[j] and arr[j+1], swaps if out of order. Outer loop repeats n-1 times.',
            testCases: [{ input: '[5,2,3,1]', expected: '1 2 3 5' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def sortArray(self, nums: List[int]) -> List[int]:\n        # Implement bubble sort\n        pass\n',
                javascript: 'var sortArray = function(nums) {\n    // Implement bubble sort\n    \n};\n',
                java: 'class Solution {\n    public int[] sortArray(int[] nums) {\n        // Implement bubble sort\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<int> sortArray(vector<int>& nums) {\n        // Implement bubble sort\n        \n    }\n};\n',
                c: 'int* sortArray(int* nums, int numsSize, int* returnSize) {\n    \n}\n',
            }
        },
        {
            id: 26, title: 'Sort an Array (Merge Sort)', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/sort-an-array/',
            description: 'Given an array of integers nums, sort the array in ascending order using Merge Sort and return it.\n\nMerge sort is a divide and conquer algorithm with O(n log n) time complexity.',
            examples: [
                { input: 'nums = [5,2,3,1]', output: '[1,2,3,5]', explanation: '' },
                { input: 'nums = [5,1,1,2,0,0]', output: '[0,0,1,1,2,5]', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 5 * 10⁴', '-5 * 10⁴ <= nums[i] <= 5 * 10⁴'],
            hint: 'Divide and conquer approach.',
            solution: 'Recursively split array in half. Merge two sorted halves by comparing elements one by one.',
            testCases: [{ input: '[38,27,43,3,9,82,10]', expected: '3 9 10 27 38 43 82' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def sortArray(self, nums: List[int]) -> List[int]:\n        # Implement merge sort\n        pass\n',
                javascript: 'var sortArray = function(nums) {\n    // Implement merge sort\n    \n};\n',
                java: 'class Solution {\n    public int[] sortArray(int[] nums) {\n        // Implement merge sort\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<int> sortArray(vector<int>& nums) {\n        // Implement merge sort\n        \n    }\n};\n',
                c: 'int* sortArray(int* nums, int numsSize, int* returnSize) {\n    \n}\n',
            }
        },
        {
            id: 27, title: 'Sort Colors', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/sort-colors/',
            description: 'Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue.\n\nWe will use the integers 0, 1, and 2 to represent the color red, white, and blue, respectively.\n\nYou must solve this problem without using the library sort function.',
            examples: [
                { input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]', explanation: '' },
                { input: 'nums = [2,0,1]', output: '[0,1,2]', explanation: '' },
            ],
            constraints: ['n == nums.length', '1 <= n <= 300', 'nums[i] is either 0, 1, or 2.'],
            hint: 'Use Dutch National Flag algorithm with 3 pointers.',
            solution: 'Three pointers: low, mid, high. Swap arr[mid] based on value. Move pointers accordingly.',
            testCases: [{ input: '[2,0,2,1,1,0]', expected: '0 0 1 1 2 2' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def sortColors(self, nums: List[int]) -> None:\n        """\n        Do not return anything, modify nums in-place instead.\n        """\n        pass\n',
                javascript: 'var sortColors = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public void sortColors(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'void sortColors(int* nums, int numsSize) {\n    \n}\n',
            }
        },
    ],
    Recursion: [
        {
            id: 28, title: 'Factorial using Recursion', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/find-the-winner-of-an-array-game/',
            description: 'Calculate the factorial of n using recursion.\n\nFactorial of n (written as n!) is defined as:\nn! = n × (n-1) × (n-2) × ... × 2 × 1\n\nBase case: 0! = 1 and 1! = 1',
            examples: [
                { input: 'n = 5', output: '120', explanation: '5! = 5 × 4 × 3 × 2 × 1 = 120' },
                { input: 'n = 0', output: '1', explanation: '0! = 1 (by definition)' },
                { input: 'n = 10', output: '3628800', explanation: '' },
            ],
            constraints: ['0 <= n <= 12'],
            hint: 'Base case is n=0 or n=1.',
            solution: 'return n <= 1 ? 1 : n * factorial(n-1)',
            testCases: [{ input: '5', expected: '120' }, { input: '10', expected: '3628800' }],
            starterCode: {
                python: 'class Solution:\n    def factorial(self, n: int) -> int:\n        pass\n',
                javascript: 'var factorial = function(n) {\n    \n};\n',
                java: 'class Solution {\n    public long factorial(int n) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    long long factorial(int n) {\n        \n    }\n};\n',
                c: 'long long factorial(int n) {\n    \n}\n',
            }
        },
        {
            id: 29, title: 'Generate Parentheses', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/generate-parentheses/',
            description: 'Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.',
            examples: [
                { input: 'n = 3', output: '["((()))","(()())","(())()","()(())","()()()"]', explanation: '' },
                { input: 'n = 1', output: '["()"]', explanation: '' },
            ],
            constraints: ['1 <= n <= 8'],
            hint: 'Use backtracking with open and close counts.',
            solution: 'Add open bracket if open < n. Add close bracket if close < open. Base case: string length = 2n.',
            testCases: [{ input: '3', expected: '((()))\n(()())\n(())()\n()(())\n()()()' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def generateParenthesis(self, n: int) -> List[str]:\n        pass\n',
                javascript: 'var generateParenthesis = function(n) {\n    \n};\n',
                java: 'class Solution {\n    public List<String> generateParenthesis(int n) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<string> generateParenthesis(int n) {\n        \n    }\n};\n',
                c: 'char** generateParenthesis(int n, int* returnSize) {\n    \n}\n',
            }
        },
        {
            id: 30, title: 'Tower of Hanoi', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/minimum-moves-to-reach-target-with-rotations/',
            description: 'Solve the Tower of Hanoi problem for n disks.\n\nThe Tower of Hanoi is a mathematical puzzle where we have three rods and n disks. The objective is to move the entire stack to another rod, obeying the following rules:\n1. Only one disk can be moved at a time.\n2. Each move consists of taking the upper disk from one of the stacks and placing it on top of another stack.\n3. No disk may be placed on top of a smaller disk.\n\nReturn the minimum number of moves required.',
            examples: [
                { input: 'n = 1', output: '1', explanation: 'Move disk 1 from source to destination.' },
                { input: 'n = 2', output: '3', explanation: 'Move disk 1 to auxiliary, disk 2 to destination, disk 1 to destination.' },
                { input: 'n = 3', output: '7', explanation: 'Minimum 7 moves needed.' },
            ],
            constraints: ['1 <= n <= 15'],
            hint: 'Move n-1 disks to auxiliary, move nth disk, move n-1 disks to destination.',
            solution: 'The minimum moves = 2^n - 1. Recursively: hanoi(n-1, src, dest, aux) + 1 + hanoi(n-1, aux, src, dest).',
            testCases: [{ input: '3', expected: '7' }, { input: '4', expected: '15' }],
            starterCode: {
                python: 'class Solution:\n    def hanoi(self, n: int) -> int:\n        # Return minimum number of moves\n        pass\n',
                javascript: 'var hanoi = function(n) {\n    // Return minimum number of moves\n    \n};\n',
                java: 'class Solution {\n    public int hanoi(int n) {\n        // Return minimum number of moves\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int hanoi(int n) {\n        // Return minimum number of moves\n        \n    }\n};\n',
                c: 'int hanoi(int n) {\n    \n}\n',
            }
        },
    ],
    Graphs: [
        {
            id: 31, title: 'Number of Islands', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/number-of-islands/',
            description: "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.\n\nAn island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.",
            examples: [
                { input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: '1', explanation: '' },
                { input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output: '3', explanation: '' },
            ],
            constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 300', "grid[i][j] is '0' or '1'."],
            hint: 'Use DFS to mark visited land cells.',
            solution: "For each unvisited '1', increment count and DFS to mark all connected '1's as visited.",
            testCases: [{ input: '11110\n11010\n11000\n00000', expected: '1' }, { input: '11000\n11000\n00100\n00011', expected: '3' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def numIslands(self, grid: List[List[str]]) -> int:\n        pass\n',
                javascript: 'var numIslands = function(grid) {\n    \n};\n',
                java: 'class Solution {\n    public int numIslands(char[][] grid) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        \n    }\n};\n',
                c: 'int numIslands(char** grid, int gridSize, int* gridColSize) {\n    \n}\n',
            }
        },
        {
            id: 32, title: 'Course Schedule', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/course-schedule/',
            description: 'There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai.\n\nReturn true if you can finish all courses. Otherwise, return false.',
            examples: [
                { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true', explanation: 'There are a total of 2 courses to take. To take course 1 you should have finished course 0. So it is possible.' },
                { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false', explanation: 'There are a total of 2 courses to take. To take course 1 you should have finished course 0, and to take course 0 you should also have finished course 1. So it is impossible.' },
            ],
            constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000', 'prerequisites[i].length == 2', '0 <= ai, bi < numCourses', 'All the pairs prerequisites[i] are unique.'],
            hint: 'Detect cycle in directed graph.',
            solution: 'Build adjacency list. Use DFS with states: unvisited, visiting, visited. If visiting node again, cycle exists.',
            testCases: [{ input: '2\n1 0', expected: 'true' }, { input: '2\n1 0\n0 1', expected: 'false' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        pass\n',
                javascript: 'var canFinish = function(numCourses, prerequisites) {\n    \n};\n',
                java: 'class Solution {\n    public boolean canFinish(int numCourses, int[][] prerequisites) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        \n    }\n};\n',
                c: 'bool canFinish(int numCourses, int** prerequisites, int prerequisitesSize, int* prerequisitesColSize) {\n    \n}\n',
            }
        },
        {
            id: 33, title: 'Clone Graph', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/clone-graph/',
            description: "Given a reference of a node in a connected undirected graph, return a deep copy (clone) of the graph.\n\nEach node in the graph contains a value (int) and a list (List[Node]) of its neighbors.",
            examples: [
                { input: 'adjList = [[2,4],[1,3],[2,4],[1,3]]', output: '[[2,4],[1,3],[2,4],[1,3]]', explanation: '' },
                { input: 'adjList = [[]]', output: '[[]]', explanation: 'Node 1 has no neighbors.' },
            ],
            constraints: ['The number of nodes in the graph is in the range [0, 100].', '1 <= Node.val <= 100', 'Node.val is unique for each node.', 'There are no repeated edges and no self-loops in the graph.'],
            hint: 'Use DFS with a hashmap to track cloned nodes.',
            solution: 'Use DFS. For each node, create a clone and store in hashmap. Recursively clone all neighbors.',
            testCases: [{ input: '[[2,4],[1,3],[2,4],[1,3]]', expected: '[[2,4],[1,3],[2,4],[1,3]]' }],
            starterCode: {
                python: '# Definition for a Node.\n# class Node:\n#     def __init__(self, val = 0, neighbors = None):\n#         self.val = val\n#         self.neighbors = neighbors if neighbors is not None else []\n\nclass Solution:\n    def cloneGraph(self, node):\n        pass\n',
                javascript: 'var cloneGraph = function(node) {\n    \n};\n',
                java: 'class Solution {\n    public Node cloneGraph(Node node) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    Node* cloneGraph(Node* node) {\n        \n    }\n};\n',
                c: 'struct Node* cloneGraph(struct Node* node) {\n    \n}\n',
            }
        },
        {
            id: 34, title: 'BFS - Rotting Oranges', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/rotting-oranges/',
            description: 'You are given an m x n grid where each cell can have one of three values:\n- 0 representing an empty cell,\n- 1 representing a fresh orange,\n- 2 representing a rotten orange.\n\nEvery minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten.\n\nReturn the minimum number of minutes that must elapse until no cell has a fresh orange. If this is impossible, return -1.',
            examples: [
                { input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', output: '4', explanation: '' },
                { input: 'grid = [[2,1,1],[0,1,1],[1,0,1]]', output: '-1', explanation: 'The orange in the bottom left corner (row 2, column 0) is never rotten, because rotting only happens 4-directionally.' },
                { input: 'grid = [[0,2]]', output: '0', explanation: 'Since there are already no fresh oranges at minute 0, the answer is just 0.' },
            ],
            constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 10', 'grid[i][j] is 0, 1, or 2.'],
            hint: 'Use multi-source BFS starting from all rotten oranges.',
            solution: 'Add all rotten oranges to queue. BFS level by level (each level = 1 minute). Track fresh orange count.',
            testCases: [{ input: '2 1 1\n1 1 0\n0 1 1', expected: '4' }, { input: '0 2', expected: '0' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def orangesRotting(self, grid: List[List[int]]) -> int:\n        pass\n',
                javascript: 'var orangesRotting = function(grid) {\n    \n};\n',
                java: 'class Solution {\n    public int orangesRotting(int[][] grid) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int orangesRotting(vector<vector<int>>& grid) {\n        \n    }\n};\n',
                c: 'int orangesRotting(int** grid, int gridSize, int* gridColSize) {\n    \n}\n',
            }
        },
    ],
    'Binary Search': [
        {
            id: 35, title: 'Binary Search', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/binary-search/',
            description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.\n\nYou must write an algorithm with O(log n) runtime complexity.',
            examples: [
                { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 exists in nums and its index is 4.' },
                { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1', explanation: '2 does not exist in nums so return -1.' },
            ],
            constraints: ['1 <= nums.length <= 10⁴', '-10⁴ < nums[i], target < 10⁴', 'All the integers in nums are unique.', 'nums is sorted in ascending order.'],
            hint: 'Use left and right pointers, check middle element.',
            solution: 'While left <= right, mid = (left+right)/2. If arr[mid] == target return mid. If less, left = mid+1. If more, right = mid-1.',
            testCases: [{ input: '[-1,0,3,5,9,12]\n9', expected: '4' }, { input: '[-1,0,3,5,9,12]\n2', expected: '-1' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        pass\n',
                javascript: 'var search = function(nums, target) {\n    \n};\n',
                java: 'class Solution {\n    public int search(int[] nums, int target) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        \n    }\n};\n',
                c: 'int search(int* nums, int numsSize, int target) {\n    \n}\n',
            }
        },
        {
            id: 36, title: 'Search in Rotated Sorted Array', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
            description: "There is an integer array nums sorted in ascending order (with distinct values).\n\nPrior to being passed to your function, nums is possibly rotated at an unknown pivot index k (1 <= k < nums.length).\n\nGiven the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums.\n\nYou must write an algorithm with O(log n) runtime complexity.",
            examples: [
                { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4', explanation: '' },
                { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1', explanation: '' },
                { input: 'nums = [1], target = 0', output: '-1', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 5000', '-10⁴ <= nums[i] <= 10⁴', 'All values of nums are unique.', 'nums is an ascending array that is possibly rotated.', '-10⁴ <= target <= 10⁴'],
            hint: 'One half is always sorted.',
            solution: 'Check which half is sorted. If target is in sorted half, search there. Else search the other half.',
            testCases: [{ input: '[4,5,6,7,0,1,2]\n0', expected: '4' }, { input: '[4,5,6,7,0,1,2]\n3', expected: '-1' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        pass\n',
                javascript: 'var search = function(nums, target) {\n    \n};\n',
                java: 'class Solution {\n    public int search(int[] nums, int target) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        \n    }\n};\n',
                c: 'int search(int* nums, int numsSize, int target) {\n    \n}\n',
            }
        },
        {
            id: 37, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
            description: 'Suppose an array of length n sorted in ascending order is rotated between 1 and n times.\n\nGiven the sorted rotated array nums of unique elements, return the minimum element of this array.\n\nYou must write an algorithm that runs in O(log n) time.',
            examples: [
                { input: 'nums = [3,4,5,1,2]', output: '1', explanation: 'The original array was [1,2,3,4,5] rotated 3 times.' },
                { input: 'nums = [4,5,6,7,0,1,2]', output: '0', explanation: 'The original array was [0,1,2,4,5,6,7] and it was rotated 4 times.' },
                { input: 'nums = [11,13,15,17]', output: '11', explanation: 'The original array was [11,13,15,17] and it was rotated 4 times.' },
            ],
            constraints: ['n == nums.length', '1 <= n <= 5000', '-5000 <= nums[i] <= 5000', 'All the integers of nums are unique.', 'nums is sorted and rotated between 1 and n times.'],
            hint: 'The minimum is where rotation happened.',
            solution: 'Binary search. If arr[mid] > arr[right], minimum is in right half. Else minimum is in left half including mid.',
            testCases: [{ input: '[3,4,5,1,2]', expected: '1' }, { input: '[4,5,6,7,0,1,2]', expected: '0' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def findMin(self, nums: List[int]) -> int:\n        pass\n',
                javascript: 'var findMin = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public int findMin(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int findMin(int* nums, int numsSize) {\n    \n}\n',
            }
        },
        {
            id: 38, title: 'Find First and Last Position', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
            description: 'Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value.\n\nIf target is not found in the array, return [-1, -1].\n\nYou must write an algorithm with O(log n) runtime complexity.',
            examples: [
                { input: 'nums = [5,7,7,8,8,10], target = 8', output: '[3,4]', explanation: '' },
                { input: 'nums = [5,7,7,8,8,10], target = 6', output: '[-1,-1]', explanation: '' },
                { input: 'nums = [], target = 0', output: '[-1,-1]', explanation: '' },
            ],
            constraints: ['0 <= nums.length <= 10⁵', '-10⁹ <= nums[i] <= 10⁹', 'nums is a non-decreasing array.', '-10⁹ <= target <= 10⁹'],
            hint: 'Run binary search twice.',
            solution: 'First binary search finds leftmost position (dont stop at first match). Second finds rightmost position.',
            testCases: [{ input: '[5,7,7,8,8,10]\n8', expected: '3 4' }, { input: '[5,7,7,8,8,10]\n6', expected: '-1 -1' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def searchRange(self, nums: List[int], target: int) -> List[int]:\n        pass\n',
                javascript: 'var searchRange = function(nums, target) {\n    \n};\n',
                java: 'class Solution {\n    public int[] searchRange(int[] nums, int target) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<int> searchRange(vector<int>& nums, int target) {\n        \n    }\n};\n',
                c: 'int* searchRange(int* nums, int numsSize, int target, int* returnSize) {\n    \n}\n',
            }
        },
        {
            id: 39, title: 'Sqrt(x)', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/sqrtx/',
            description: "Given a non-negative integer x, return the square root of x rounded down to the nearest integer. The returned integer should be non-negative as well.\n\nYou must not use any built-in exponent function or operator.\n\nFor example, do not use pow(x, 0.5) in c++ or x ** 0.5 in python.",
            examples: [
                { input: 'x = 4', output: '2', explanation: 'The square root of 4 is 2, so we return 2.' },
                { input: 'x = 8', output: '2', explanation: 'The square root of 8 is 2.82842..., and since we round it down to the nearest integer, 2 is returned.' },
            ],
            constraints: ['0 <= x <= 2³¹ - 1'],
            hint: 'Binary search between 1 and x.',
            solution: 'Binary search from 1 to x. If mid*mid == x return mid. If mid*mid < x, store mid and go right. Else go left.',
            testCases: [{ input: '4', expected: '2' }, { input: '8', expected: '2' }],
            starterCode: {
                python: 'class Solution:\n    def mySqrt(self, x: int) -> int:\n        pass\n',
                javascript: 'var mySqrt = function(x) {\n    \n};\n',
                java: 'class Solution {\n    public int mySqrt(int x) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int mySqrt(int x) {\n        \n    }\n};\n',
                c: 'int mySqrt(int x) {\n    \n}\n',
            }
        },
    ],
    'Stack & Queue': [
        {
            id: 40, title: 'Min Stack', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/min-stack/',
            description: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.\n\nImplement the MinStack class:\n- MinStack() initializes the stack object.\n- void push(int val) pushes the element val onto the stack.\n- void pop() removes the element on the top of the stack.\n- int top() gets the top element of the stack.\n- int getMin() retrieves the minimum element in the stack.\n\nYou must implement a solution with O(1) time complexity for each function.',
            examples: [
                { input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]', output: '[null,null,null,null,-3,null,0,-2]', explanation: '' },
            ],
            constraints: ['-2³¹ <= val <= 2³¹ - 1', 'Methods pop, top and getMin operations will always be called on non-empty stacks.', 'At most 3 * 10⁴ calls will be made to push, pop, top, and getMin.'],
            hint: 'Use an auxiliary stack to track minimums.',
            solution: 'Maintain two stacks: main stack and min stack. Push to min stack only if value <= current min.',
            testCases: [{ input: 'push -2\npush 0\npush -3\ngetMin\npop\ntop\ngetMin', expected: '-3\n0\n-2' }],
            starterCode: {
                python: 'class MinStack:\n\n    def __init__(self):\n        pass\n\n    def push(self, val: int) -> None:\n        pass\n\n    def pop(self) -> None:\n        pass\n\n    def top(self) -> int:\n        pass\n\n    def getMin(self) -> int:\n        pass\n',
                javascript: 'var MinStack = function() {\n    \n};\n\nMinStack.prototype.push = function(val) {\n    \n};\n\nMinStack.prototype.pop = function() {\n    \n};\n\nMinStack.prototype.top = function() {\n    \n};\n\nMinStack.prototype.getMin = function() {\n    \n};\n',
                java: 'class MinStack {\n\n    public MinStack() {\n        \n    }\n    \n    public void push(int val) {\n        \n    }\n    \n    public void pop() {\n        \n    }\n    \n    public int top() {\n        \n    }\n    \n    public int getMin() {\n        \n    }\n}\n',
                cpp: 'class MinStack {\npublic:\n    MinStack() {\n        \n    }\n    \n    void push(int val) {\n        \n    }\n    \n    void pop() {\n        \n    }\n    \n    int top() {\n        \n    }\n    \n    int getMin() {\n        \n    }\n};\n',
                c: '// Implement MinStack in C\ntypedef struct {\n    \n} MinStack;\n\nMinStack* minStackCreate() {\n    \n}\n\nvoid minStackPush(MinStack* obj, int val) {\n    \n}\n\nvoid minStackPop(MinStack* obj) {\n    \n}\n\nint minStackTop(MinStack* obj) {\n    \n}\n\nint minStackGetMin(MinStack* obj) {\n    \n}\n',
            }
        },
        {
            id: 41, title: 'Implement Queue using Stacks', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/implement-queue-using-stacks/',
            description: 'Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty).\n\nImplement the MyQueue class:\n- void push(int x) Pushes element x to the back of the queue.\n- int pop() Removes the element from the front of the queue and returns it.\n- int peek() Returns the element at the front of the queue.\n- boolean empty() Returns true if the queue is empty, false otherwise.',
            examples: [
                { input: '["MyQueue","push","push","peek","pop","empty"]\n[[],[1],[2],[],[],[]]', output: '[null,null,null,1,1,false]', explanation: '' },
            ],
            constraints: ['1 <= x <= 9', 'At most 100 calls will be made to push, pop, peek, and empty.', 'All the calls to pop and peek are valid.'],
            hint: 'Use one stack for push, one for pop.',
            solution: 'Push to stack1. For pop/peek, if stack2 is empty, move all elements from stack1 to stack2. Pop from stack2.',
            testCases: [{ input: 'push 1\npush 2\npeek\npop\nempty', expected: '1\n1\nfalse' }],
            starterCode: {
                python: 'class MyQueue:\n\n    def __init__(self):\n        pass\n\n    def push(self, x: int) -> None:\n        pass\n\n    def pop(self) -> int:\n        pass\n\n    def peek(self) -> int:\n        pass\n\n    def empty(self) -> bool:\n        pass\n',
                javascript: 'var MyQueue = function() {\n    \n};\n\nMyQueue.prototype.push = function(x) {\n    \n};\n\nMyQueue.prototype.pop = function() {\n    \n};\n\nMyQueue.prototype.peek = function() {\n    \n};\n\nMyQueue.prototype.empty = function() {\n    \n};\n',
                java: 'class MyQueue {\n\n    public MyQueue() {\n        \n    }\n    \n    public void push(int x) {\n        \n    }\n    \n    public int pop() {\n        \n    }\n    \n    public int peek() {\n        \n    }\n    \n    public boolean empty() {\n        \n    }\n}\n',
                cpp: 'class MyQueue {\npublic:\n    MyQueue() {\n        \n    }\n    \n    void push(int x) {\n        \n    }\n    \n    int pop() {\n        \n    }\n    \n    int peek() {\n        \n    }\n    \n    bool empty() {\n        \n    }\n};\n',
                c: 'typedef struct {\n    \n} MyQueue;\n\nMyQueue* myQueueCreate() {\n    \n}\n\nvoid myQueuePush(MyQueue* obj, int x) {\n    \n}\n\nint myQueuePop(MyQueue* obj) {\n    \n}\n\nint myQueuePeek(MyQueue* obj) {\n    \n}\n\nbool myQueueEmpty(MyQueue* obj) {\n    \n}\n',
            }
        },
        {
            id: 42, title: 'Daily Temperatures', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/daily-temperatures/',
            description: 'Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature. If there is no future day for which this is possible, keep answer[i] == 0 instead.',
            examples: [
                { input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]', explanation: '' },
                { input: 'temperatures = [30,40,50,60]', output: '[1,1,1,0]', explanation: '' },
                { input: 'temperatures = [30,60,90]', output: '[1,1,0]', explanation: '' },
            ],
            constraints: ['1 <= temperatures.length <= 10⁵', '30 <= temperatures[i] <= 100'],
            hint: 'Use a monotonic decreasing stack.',
            solution: 'Use stack storing indices. For each temp, pop indices where temp is warmer. Answer for popped index = current - popped.',
            testCases: [{ input: '[73,74,75,71,69,72,76,73]', expected: '1 1 4 2 1 1 0 0' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:\n        pass\n',
                javascript: 'var dailyTemperatures = function(temperatures) {\n    \n};\n',
                java: 'class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        \n    }\n};\n',
                c: 'int* dailyTemperatures(int* temperatures, int temperaturesSize, int* returnSize) {\n    \n}\n',
            }
        },
        {
            id: 43, title: 'Next Greater Element I', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/next-greater-element-i/',
            description: 'The next greater element of some element x in an array is the first greater element that is to the right of x in the same array.\n\nYou are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2.\n\nFor each 0 <= i < nums1.length, find the index j such that nums1[i] == nums2[j] and determine the next greater element of nums2[j] in nums2. If there is no next greater element, then the answer for this query is -1.',
            examples: [
                { input: 'nums1 = [4,1,2], nums2 = [1,3,4,2]', output: '[-1,3,-1]', explanation: '' },
                { input: 'nums1 = [2,4], nums2 = [1,2,3,4]', output: '[3,-1]', explanation: '' },
            ],
            constraints: ['1 <= nums1.length <= nums2.length <= 1000', '0 <= nums1[i], nums2[i] <= 10⁴', 'All integers in nums1 and nums2 are unique.', 'All the integers of nums1 also appear in nums2.'],
            hint: 'Use a stack and hashmap.',
            solution: 'Use monotonic stack. For each element, pop all smaller elements from stack — current element is their next greater.',
            testCases: [{ input: '[4,1,2]\n[1,3,4,2]', expected: '-1 3 -1' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def nextGreaterElement(self, nums1: List[int], nums2: List[int]) -> List[int]:\n        pass\n',
                javascript: 'var nextGreaterElement = function(nums1, nums2) {\n    \n};\n',
                java: 'class Solution {\n    public int[] nextGreaterElement(int[] nums1, int[] nums2) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {\n        \n    }\n};\n',
                c: 'int* nextGreaterElement(int* nums1, int nums1Size, int* nums2, int nums2Size, int* returnSize) {\n    \n}\n',
            }
        },
        {
            id: 44, title: 'Largest Rectangle in Histogram', difficulty: 'Hard',
            leetcode: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
            description: 'Given an array of integers heights representing the histogram bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.',
            examples: [
                { input: 'heights = [2,1,5,6,2,3]', output: '10', explanation: 'The above is a histogram where width of each bar is 1. The largest rectangle is shown in the red area, which has an area = 10 units.' },
                { input: 'heights = [2,4]', output: '4', explanation: '' },
            ],
            constraints: ['1 <= heights.length <= 10⁵', '0 <= heights[i] <= 10⁴'],
            hint: 'Use a stack to track bars.',
            solution: 'Use stack storing indices. Pop when current bar is shorter. Area = height[popped] * (current - stack.top - 1).',
            testCases: [{ input: '[2,1,5,6,2,3]', expected: '10' }, { input: '[2,4]', expected: '4' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def largestRectangleArea(self, heights: List[int]) -> int:\n        pass\n',
                javascript: 'var largestRectangleArea = function(heights) {\n    \n};\n',
                java: 'class Solution {\n    public int largestRectangleArea(int[] heights) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int largestRectangleArea(vector<int>& heights) {\n        \n    }\n};\n',
                c: 'int largestRectangleArea(int* heights, int heightsSize) {\n    \n}\n',
            }
        },
    ],
    Hashing: [
        {
            id: 45, title: 'Contains Duplicate', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/contains-duplicate/',
            description: 'Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.',
            examples: [
                { input: 'nums = [1,2,3,1]', output: 'true', explanation: '' },
                { input: 'nums = [1,2,3,4]', output: 'false', explanation: '' },
                { input: 'nums = [1,1,1,3,3,4,3,2,4,2]', output: 'true', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 10⁵', '-10⁹ <= nums[i] <= 10⁹'],
            hint: 'Store elements in a hashset.',
            solution: 'Use a set. For each element, if it already exists in set return true. Otherwise add it to set.',
            testCases: [{ input: '[1,2,3,1]', expected: 'true' }, { input: '[1,2,3,4]', expected: 'false' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def containsDuplicate(self, nums: List[int]) -> bool:\n        pass\n',
                javascript: 'var containsDuplicate = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    bool containsDuplicate(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'bool containsDuplicate(int* nums, int numsSize) {\n    \n}\n',
            }
        },
        {
            id: 46, title: 'Group Anagrams', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/group-anagrams/',
            description: 'Given an array of strings strs, group the anagrams together. You can return the answer in any order.\n\nAn Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.',
            examples: [
                { input: 'strs = ["eat","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]', explanation: '' },
                { input: 'strs = [""]', output: '[[""]]', explanation: '' },
                { input: 'strs = ["a"]', output: '[["a"]]', explanation: '' },
            ],
            constraints: ['1 <= strs.length <= 10⁴', '0 <= strs[i].length <= 100', 'strs[i] consists of lowercase English letters.'],
            hint: 'Sorted string is the key.',
            solution: 'For each string, sort it to get key. Group all strings with same sorted key using a hashmap.',
            testCases: [{ input: 'eat\ntan\nate\nnat\nbat', expected: 'bat\nnat tan\nate eat tea' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:\n        pass\n',
                javascript: 'var groupAnagrams = function(strs) {\n    \n};\n',
                java: 'class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        \n    }\n};\n',
                c: 'char*** groupAnagrams(char** strs, int strsSize, int* returnSize, int** returnColumnSizes) {\n    \n}\n',
            }
        },
        {
            id: 47, title: 'Longest Consecutive Sequence', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/longest-consecutive-sequence/',
            description: 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.\n\nYou must write an algorithm that runs in O(n) time.',
            examples: [
                { input: 'nums = [100,4,200,1,3,2]', output: '4', explanation: 'The longest consecutive elements sequence is [1, 2, 3, 4]. Therefore its length is 4.' },
                { input: 'nums = [0,3,7,2,5,8,4,6,0,1]', output: '9', explanation: '' },
            ],
            constraints: ['0 <= nums.length <= 10⁵', '-10⁹ <= nums[i] <= 10⁹'],
            hint: 'Use a HashSet for O(1) lookup.',
            solution: 'Add all to set. For each num, if num-1 not in set, it is start of sequence. Count consecutive nums from there.',
            testCases: [{ input: '[100,4,200,1,3,2]', expected: '4' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def longestConsecutive(self, nums: List[int]) -> int:\n        pass\n',
                javascript: 'var longestConsecutive = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public int longestConsecutive(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int longestConsecutive(int* nums, int numsSize) {\n    \n}\n',
            }
        },
        {
            id: 48, title: 'Subarray Sum Equals K', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/subarray-sum-equals-k/',
            description: 'Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.\n\nA subarray is a contiguous non-empty sequence of elements within an array.',
            examples: [
                { input: 'nums = [1,1,1], k = 2', output: '2', explanation: '' },
                { input: 'nums = [1,2,3], k = 3', output: '2', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 2 * 10⁴', '-1000 <= nums[i] <= 1000', '-10⁷ <= k <= 10⁷'],
            hint: 'Use prefix sum with hashmap.',
            solution: 'Track prefix sum. For each sum, check if (sum-k) exists in map. Count of that value is number of valid subarrays.',
            testCases: [{ input: '[1,1,1]\n2', expected: '2' }, { input: '[1,2,3]\n3', expected: '2' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def subarraySum(self, nums: List[int], k: int) -> int:\n        pass\n',
                javascript: 'var subarraySum = function(nums, k) {\n    \n};\n',
                java: 'class Solution {\n    public int subarraySum(int[] nums, int k) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        \n    }\n};\n',
                c: 'int subarraySum(int* nums, int numsSize, int k) {\n    \n}\n',
            }
        },
    ],
    'Two Pointers': [
        {
            id: 49, title: '3Sum', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/3sum/',
            description: 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.\n\nNotice that the solution set must not contain duplicate triplets.',
            examples: [
                { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]', explanation: '' },
                { input: 'nums = [0,1,1]', output: '[]', explanation: 'The only possible triplet does not sum up to 0.' },
                { input: 'nums = [0,0,0]', output: '[[0,0,0]]', explanation: 'The only possible triplet sums up to 0.' },
            ],
            constraints: ['3 <= nums.length <= 3000', '-10⁵ <= nums[i] <= 10⁵'],
            hint: 'Sort array, fix one element and use two pointers.',
            solution: 'Sort array. For each i, use left=i+1 and right=n-1. Move pointers based on sum. Skip duplicates.',
            testCases: [{ input: '[-1,0,1,2,-1,-4]', expected: '-1 -1 2\n-1 0 1' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def threeSum(self, nums: List[int]) -> List[List[int]]:\n        pass\n',
                javascript: 'var threeSum = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int** threeSum(int* nums, int numsSize, int* returnSize, int** returnColumnSizes) {\n    \n}\n',
            }
        },
        {
            id: 50, title: 'Container With Most Water', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/container-with-most-water/',
            description: 'You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).\n\nFind two lines that together with the x-axis form a container, such that the container contains the most water.\n\nReturn the maximum amount of water a container can store.',
            examples: [
                { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49', explanation: 'The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water the container can contain is 49.' },
                { input: 'height = [1,1]', output: '1', explanation: '' },
            ],
            constraints: ['n == height.length', '2 <= n <= 10⁵', '0 <= height[i] <= 10⁴'],
            hint: 'Use two pointers from both ends.',
            solution: 'Left and right pointers. Area = min(height[l], height[r]) * (r-l). Move pointer with smaller height inward.',
            testCases: [{ input: '[1,8,6,2,5,4,8,3,7]', expected: '49' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def maxArea(self, height: List[int]) -> int:\n        pass\n',
                javascript: 'var maxArea = function(height) {\n    \n};\n',
                java: 'class Solution {\n    public int maxArea(int[] height) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        \n    }\n};\n',
                c: 'int maxArea(int* height, int heightSize) {\n    \n}\n',
            }
        },
        {
            id: 51, title: 'Remove Duplicates from Sorted Array', difficulty: 'Easy',
            leetcode: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/',
            description: 'Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Then return the number of unique elements in nums.',
            examples: [
                { input: 'nums = [1,1,2]', output: '2, nums = [1,2,_]', explanation: 'Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.' },
                { input: 'nums = [0,0,1,1,1,2,2,3,3,4]', output: '5, nums = [0,1,2,3,4,_,_,_,_,_]', explanation: 'Your function should return k = 5, with the first five elements of nums being 0, 1, 2, 3, and 4 respectively.' },
            ],
            constraints: ['1 <= nums.length <= 3 * 10⁴', '-100 <= nums[i] <= 100', 'nums is sorted in non-decreasing order.'],
            hint: 'Use slow and fast pointer.',
            solution: 'Slow pointer tracks unique position. Fast pointer scans. When arr[fast] != arr[slow], increment slow and copy.',
            testCases: [{ input: '[1,1,2]', expected: '2' }, { input: '[0,0,1,1,1,2,2,3,3,4]', expected: '5' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def removeDuplicates(self, nums: List[int]) -> int:\n        pass\n',
                javascript: 'var removeDuplicates = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public int removeDuplicates(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int removeDuplicates(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int removeDuplicates(int* nums, int numsSize) {\n    \n}\n',
            }
        },
        {
            id: 52, title: 'Trapping Rain Water', difficulty: 'Hard',
            leetcode: 'https://leetcode.com/problems/trapping-rain-water/',
            description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
            examples: [
                { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6', explanation: 'The above elevation map (black section) is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water (blue section) are being trapped.' },
                { input: 'height = [4,2,0,3,2,5]', output: '9', explanation: '' },
            ],
            constraints: ['n == height.length', '1 <= n <= 2 * 10⁴', '0 <= height[i] <= 10⁵'],
            hint: 'Use two pointers tracking max from each side.',
            solution: 'Two pointers l and r. Track leftMax and rightMax. Water at each position = min(leftMax, rightMax) - height[i].',
            testCases: [{ input: '[0,1,0,2,1,0,1,3,2,1,2,1]', expected: '6' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def trap(self, height: List[int]) -> int:\n        pass\n',
                javascript: 'var trap = function(height) {\n    \n};\n',
                java: 'class Solution {\n    public int trap(int[] height) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    int trap(vector<int>& height) {\n        \n    }\n};\n',
                c: 'int trap(int* height, int heightSize) {\n    \n}\n',
            }
        },
    ],
    Backtracking: [
        {
            id: 53, title: 'Subsets', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/subsets/',
            description: 'Given an integer array nums of unique elements, return all possible subsets (the power set).\n\nThe solution set must not contain duplicate subsets. Return the solution in any order.',
            examples: [
                { input: 'nums = [1,2,3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]', explanation: '' },
                { input: 'nums = [0]', output: '[[],[0]]', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 10', '-10 <= nums[i] <= 10', 'All the numbers of nums are unique.'],
            hint: 'Use backtracking or bit manipulation.',
            solution: 'Backtrack: at each index either include or exclude the element. Add current subset to result at each step.',
            testCases: [{ input: '[1,2,3]', expected: '\n1\n1 2\n1 2 3\n1 3\n2\n2 3\n3' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def subsets(self, nums: List[int]) -> List[List[int]]:\n        pass\n',
                javascript: 'var subsets = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<vector<int>> subsets(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int** subsets(int* nums, int numsSize, int* returnSize, int** returnColumnSizes) {\n    \n}\n',
            }
        },
        {
            id: 54, title: 'Permutations', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/permutations/',
            description: 'Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.',
            examples: [
                { input: 'nums = [1,2,3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]', explanation: '' },
                { input: 'nums = [0,1]', output: '[[0,1],[1,0]]', explanation: '' },
                { input: 'nums = [1]', output: '[[1]]', explanation: '' },
            ],
            constraints: ['1 <= nums.length <= 6', '-10 <= nums[i] <= 10', 'All the integers of nums are unique.'],
            hint: 'Swap elements and recurse.',
            solution: 'For each position, swap current element with each remaining element, recurse, then swap back (backtrack).',
            testCases: [{ input: '[1,2,3]', expected: '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 2 1\n3 1 2' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def permute(self, nums: List[int]) -> List[List[int]]:\n        pass\n',
                javascript: 'var permute = function(nums) {\n    \n};\n',
                java: 'class Solution {\n    public List<List<Integer>> permute(int[] nums) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<vector<int>> permute(vector<int>& nums) {\n        \n    }\n};\n',
                c: 'int** permute(int* nums, int numsSize, int* returnSize, int** returnColumnSizes) {\n    \n}\n',
            }
        },
        {
            id: 55, title: 'Combination Sum', difficulty: 'Medium',
            leetcode: 'https://leetcode.com/problems/combination-sum/',
            description: 'Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order.\n\nThe same number may be chosen from candidates an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different.',
            examples: [
                { input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]', explanation: '2 and 3 are candidates, and 2+2+3=7. 7 is a candidate, and 7=7. These are the only two combinations.' },
                { input: 'candidates = [2,3,5], target = 8', output: '[[2,2,2,2],[2,3,3],[3,5]]', explanation: '' },
            ],
            constraints: ['1 <= candidates.length <= 30', '2 <= candidates[i] <= 40', 'All elements of candidates are distinct.', '1 <= target <= 40'],
            hint: 'Backtrack with remaining target.',
            solution: 'Sort candidates. At each step either pick current element (reduce target) or move to next. Stop when target=0.',
            testCases: [{ input: '[2,3,6,7]\n7', expected: '2 2 3\n7' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:\n        pass\n',
                javascript: 'var combinationSum = function(candidates, target) {\n    \n};\n',
                java: 'class Solution {\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        \n    }\n};\n',
                c: 'int** combinationSum(int* candidates, int candidatesSize, int target, int* returnSize, int** returnColumnSizes) {\n    \n}\n',
            }
        },
        {
            id: 56, title: 'N-Queens', difficulty: 'Hard',
            leetcode: 'https://leetcode.com/problems/n-queens/',
            description: 'The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other.\n\nGiven an integer n, return all distinct solutions to the n-queens puzzle. You may return the answer in any order.\n\nEach solution contains a distinct board configuration of the n-queens placement, where Q indicates a queen and . indicates an empty space.',
            examples: [
                { input: 'n = 4', output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]', explanation: 'There exist two distinct solutions to the 4-queens puzzle as shown above.' },
                { input: 'n = 1', output: '[["Q"]]', explanation: '' },
            ],
            constraints: ['1 <= n <= 9'],
            hint: 'Use backtracking row by row.',
            solution: 'Place queen row by row. Check if column and both diagonals are safe. If yes place and recurse. Backtrack if stuck.',
            testCases: [{ input: '4', expected: '2' }, { input: '1', expected: '1' }],
            starterCode: {
                python: 'from typing import List\n\nclass Solution:\n    def solveNQueens(self, n: int) -> List[List[str]]:\n        pass\n',
                javascript: 'var solveNQueens = function(n) {\n    \n};\n',
                java: 'class Solution {\n    public List<List<String>> solveNQueens(int n) {\n        \n    }\n}\n',
                cpp: 'class Solution {\npublic:\n    vector<vector<string>> solveNQueens(int n) {\n        \n    }\n};\n',
                c: 'char*** solveNQueens(int n, int* returnSize, int** returnColumnSizes) {\n    \n}\n',
            }
        },
    ],
}

const difficultyColor = {
    Easy: 'bg-green-50 text-green-600',
    Medium: 'bg-yellow-50 text-yellow-600',
    Hard: 'bg-red-50 text-red-600',
}

const languages = ['python', 'javascript', 'java', 'cpp', 'c']

function DSA() {
    const [selectedTopic, setSelectedTopic] = useState('Arrays')
    const [selectedProblem, setSelectedProblem] = useState(null)
    const [showSolution, setShowSolution] = useState(false)
    const [solved, setSolved] = useState(() => {
        const user = JSON.parse(localStorage.getItem('user') || 'null')
        const key = user ? `placeprep_progress_${user.email}` : 'placeprep_progress_guest'
        const p = JSON.parse(localStorage.getItem(key) || '{}')
        const dsaData = p.dsa || {}
        return Object.values(dsaData).filter(d => d.status === 'solved').map(d => d.id)
    })
    const [code, setCode] = useState(defaultStarterCode['python'])
    const [language, setLanguage] = useState('python')
    const [output, setOutput] = useState('')
    const [running, setRunning] = useState(false)
    const [testResults, setTestResults] = useState([])
    const [rightTab, setRightTab] = useState('code')

    const selectProblem = (problem) => {
        setSelectedProblem(problem)
        setShowSolution(false)
        setCode(problem.starterCode?.[language] || defaultStarterCode[language])
        setOutput('')
        setTestResults([])
        setRightTab('code')
    }

    const handleLanguageChange = (lang) => {
        setLanguage(lang)
        setCode(selectedProblem?.starterCode?.[lang] || defaultStarterCode[lang])
        setOutput('')
        setTestResults([])
    }

    const wrapCode = (lang, userCode, stdin) => {
        if (lang === 'cpp') {
            return `#include <bits/stdc++.h>\nusing namespace std;\n\n${userCode}`
        }
        if (lang === 'c') {
            return `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <stdbool.h>\n\n${userCode}`
        }
        if (lang === 'java') {
            if (!userCode.includes('public class Main') && !userCode.includes('class Main')) {
                return userCode
            }
            return userCode
        }
        return userCode
    }

    const runCode = async () => {
        if (!code.trim()) return
        setRunning(true)
        setOutput('Running...')
        setTestResults([])
        try {
            const wrappedCode = wrapCode(language, code, '')
            const res = await fetch('http://localhost:5000/api/compile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ language, code: wrappedCode, stdin: '' })
            })
            const data = await res.json()
            const result = data.stdout || data.stderr || data.error || 'No output'
            setOutput(result)
        } catch (err) {
            setOutput('Error: Could not connect to compiler. Make sure backend is running.')
        }
        setRunning(false)
    }

    const runTestCases = async () => {
        if (!selectedProblem?.testCases || !code.trim()) return
        setRunning(true)
        setTestResults([])
        setOutput('')
        setRightTab('testcases')
        const results = []
        let allPassed = true

        for (const tc of selectedProblem.testCases) {
            try {
                const wrappedCode = wrapCode(language, code, tc.input)
                const res = await fetch('http://localhost:5000/api/compile', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ language, code: wrappedCode, stdin: tc.input })
                })
                const data = await res.json()
                const actual = (data.stdout || data.stderr || '').trim()
                const expected = tc.expected.trim()
                const passed = actual === expected && !data.stderr
                if (!passed) allPassed = false
                results.push({
                    input: tc.input,
                    expected,
                    actual,
                    passed,
                    error: data.stderr || data.error || ''
                })
            } catch (err) {
                results.push({ input: tc.input, expected: tc.expected, actual: 'Connection Error', passed: false, error: 'Could not connect to compiler' })
                allPassed = false
            }
        }

        setTestResults(results)

        if (allPassed) {
            const newSolved = [...new Set([...solved, selectedProblem.id])]
            setSolved(newSolved)
            trackDSA(selectedProblem.id, selectedProblem.title, selectedTopic, 'solved')
            setOutput('🎉 All test cases passed! Problem marked as solved!')
        } else {
            const passed = results.filter(r => r.passed).length
            setOutput(`${passed}/${results.length} test cases passed`)
        }
        setRunning(false)
    }

    const allProblems = Object.values(problems).flat()
    const easyCount = solved.filter(id => allProblems.find(p => p.id === id)?.difficulty === 'Easy').length
    const mediumCount = solved.filter(id => allProblems.find(p => p.id === id)?.difficulty === 'Medium').length
    const hardCount = solved.filter(id => allProblems.find(p => p.id === id)?.difficulty === 'Hard').length

    return (
        <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-secondary, #1a1a2e)' }}>
            <div className="px-4 py-4">

                {/* Stats Bar */}
                <div className="flex items-center gap-4 mb-4">
                    <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>DSA Practice</h2>
                    <div className="flex gap-2">
                        {[
                            { label: 'Solved', value: solved.length, color: 'text-gray-400' },
                            { label: 'Easy', value: easyCount, color: 'text-green-500' },
                            { label: 'Medium', value: mediumCount, color: 'text-yellow-500' },
                            { label: 'Hard', value: hardCount, color: 'text-red-500' },
                            { label: 'Total', value: allProblems.length, color: 'text-purple-500' },
                        ].map(stat => (
                            <div key={stat.label} className="flex items-center gap-1 px-3 py-1 rounded-lg bg-white border border-gray-200 text-xs">
                                <span className={`font-bold ${stat.color}`}>{stat.value}</span>
                                <span className="text-gray-400">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Layout */}
                <div className="flex gap-3" style={{ height: 'calc(100vh - 140px)' }}>

                    {/* LEFT: Topics + Problems */}
                    <div className="flex gap-2 w-72 flex-shrink-0">

                        {/* Topics */}
                        <div className="w-32 overflow-y-auto space-y-1">
                            {topics.map(topic => (
                                <button key={topic} onClick={() => { setSelectedTopic(topic); setSelectedProblem(null) }}
                                    className={`w-full text-left px-2 py-2 rounded-lg text-xs font-medium transition-all ${selectedTopic === topic ? 'bg-purple-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-purple-300'}`}>
                                    {topic}
                                </button>
                            ))}
                        </div>

                        {/* Problems */}
                        <div className="flex-1 overflow-y-auto space-y-1">
                            {(problems[selectedTopic] || []).map(problem => (
                                <button key={problem.id} onClick={() => selectProblem(problem)}
                                    className={`w-full text-left px-2 py-2 rounded-lg border text-xs transition-all ${selectedProblem?.id === problem.id ? 'border-purple-500 bg-purple-50' : 'bg-white border-gray-200 hover:border-purple-300'}`}>
                                    <div className="flex justify-between items-center gap-1">
                                        <span className={`font-medium truncate ${solved.includes(problem.id) ? 'text-green-600' : 'text-gray-700'}`}>
                                            {solved.includes(problem.id) ? '✓ ' : ''}{problem.title}
                                        </span>
                                        <span className={`flex-shrink-0 text-xs px-1 py-0.5 rounded ${difficultyColor[problem.difficulty]}`}>
                                            {problem.difficulty[0]}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* MIDDLE: Problem Description */}
                    <div className="w-[38%] flex-shrink-0 bg-white rounded-xl border border-gray-200 flex flex-col overflow-hidden">
                        {!selectedProblem ? (
                            <div className="flex-1 flex items-center justify-center text-gray-400">
                                <div className="text-center">
                                    <p className="text-3xl mb-2">💻</p>
                                    <p className="text-sm">Select a problem</p>
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Problem Header */}
                                <div className="px-5 pt-4 pb-3 border-b border-gray-100">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-bold text-base text-gray-900">{selectedProblem.title}</h3>
                                        <div className="flex gap-2 flex-shrink-0 ml-2">
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${difficultyColor[selectedProblem.difficulty]}`}>
                                                {selectedProblem.difficulty}
                                            </span>
                                            <a href={selectedProblem.leetcode} target="_blank" rel="noreferrer"
                                                className="text-xs text-orange-500 border border-orange-300 px-2 py-0.5 rounded-full hover:bg-orange-50">
                                                🔗 LeetCode
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Scrollable Content */}
                                <div className="flex-1 overflow-y-auto px-5 py-4">
                                    {/* Description */}
                                    <p className="text-sm text-gray-700 leading-relaxed mb-5 whitespace-pre-line">
                                        {selectedProblem.description}
                                    </p>

                                    {/* Examples */}
                                    {selectedProblem.examples?.map((ex, i) => (
                                        <div key={i} className="mb-4">
                                            <p className="text-xs font-bold text-gray-600 mb-2">Example {i + 1}:</p>
                                            <div className="bg-gray-900 rounded-lg px-4 py-3 text-xs font-mono">
                                                <p className="mb-1"><span className="text-gray-400">Input: </span><span className="text-white">{ex.input}</span></p>
                                                <p className="mb-1"><span className="text-gray-400">Output: </span><span className="text-green-400">{ex.output}</span></p>
                                                {ex.explanation && <p><span className="text-gray-400">Explanation: </span><span className="text-gray-300">{ex.explanation}</span></p>}
                                            </div>
                                        </div>
                                    ))}

                                    {/* Constraints */}
                                    {selectedProblem.constraints && (
                                        <div className="mb-5">
                                            <p className="text-xs font-bold text-gray-600 mb-2">Constraints:</p>
                                            <ul className="space-y-1 bg-gray-50 rounded-lg p-3">
                                                {selectedProblem.constraints.map((c, i) => (
                                                    <li key={i} className="text-xs text-gray-600 font-mono">• {c}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Hint */}
                                    <div className="border border-yellow-200 rounded-lg p-3 mb-3 bg-yellow-50">
                                        <p className="text-xs font-bold text-yellow-700 mb-1">💡 Hint</p>
                                        <p className="text-xs text-yellow-800">{selectedProblem.hint}</p>
                                    </div>

                                    {/* Solution Toggle */}
                                    <button onClick={() => setShowSolution(!showSolution)}
                                        className="w-full border border-blue-200 text-blue-600 py-2 rounded-lg text-xs hover:bg-blue-50 mb-2">
                                        {showSolution ? '🙈 Hide Solution' : '🔍 Show Solution Approach'}
                                    </button>

                                    {showSolution && (
                                        <div className="border border-blue-200 rounded-lg p-3 bg-blue-50">
                                            <p className="text-xs font-bold text-blue-700 mb-1">🔍 Solution Approach</p>
                                            <p className="text-xs text-blue-800">{selectedProblem.solution}</p>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>

                    {/* RIGHT: Code Editor + Test Cases */}
                    <div className="flex-1 flex flex-col bg-gray-900 rounded-xl border border-gray-700 overflow-hidden">

                        {/* Editor Header */}
                        <div className="flex justify-between items-center px-4 py-2 bg-gray-800 border-b border-gray-700">
                            {/* Tabs */}
                            <div className="flex gap-1">
                                {[
                                    { id: 'code', label: '💻 Code' },
                                    { id: 'testcases', label: '🧪 Test Cases' },
                                ].map(tab => (
                                    <button key={tab.id} onClick={() => setRightTab(tab.id)}
                                        className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${rightTab === tab.id ? 'bg-purple-700 text-white' : 'text-gray-400 hover:text-white'}`}>
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* Language Selector */}
                            <div className="flex gap-1">
                                {languages.map(lang => (
                                    <button key={lang} onClick={() => handleLanguageChange(lang)}
                                        className={`px-2 py-1 rounded text-xs font-medium transition-all ${language === lang ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
                                        {lang}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Code Tab */}
                        {rightTab === 'code' && (
                            <div className="flex-1 flex flex-col overflow-hidden">
                                {(language === 'cpp' || language === 'java' || language === 'c') && (
                                    <div className="px-4 py-2 bg-yellow-900 bg-opacity-30 border-b border-yellow-700 text-xs text-yellow-400">
                                        ⚠️ For C++/Java/C: Write your solution in the class. Click "Run Code" to compile. "Submit & Run Tests" uses Python test runner.
                                    </div>
                                )}
                                <textarea
                                    value={code}
                                    onChange={e => setCode(e.target.value)}
                                    className="flex-1 bg-gray-900 text-green-400 font-mono text-xs px-4 py-3 focus:outline-none resize-none"
                                    spellCheck={false}
                                    style={{ minHeight: 0 }}
                                />

                                {/* Output */}
                                {output && (
                                    <div className={`px-4 py-3 border-t border-gray-700 text-xs font-mono max-h-36 overflow-y-auto ${output.includes('🎉') ? 'bg-green-900 text-green-300' : output.includes('passed') ? 'bg-yellow-900 text-yellow-300' : 'bg-gray-800 text-gray-300'}`}>
                                        <p className="text-gray-500 text-xs mb-1">Output:</p>
                                        <pre className="whitespace-pre-wrap">{output}</pre>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Test Cases Tab */}
                        {rightTab === 'testcases' && (
                            <div className="flex-1 overflow-y-auto p-4">
                                {testResults.length === 0 ? (
                                    <div>
                                        <p className="text-xs text-gray-500 mb-3">Click "Run Tests" to execute against all test cases</p>
                                        {selectedProblem?.testCases?.map((tc, i) => (
                                            <div key={i} className="mb-3 border border-gray-700 rounded-lg p-3">
                                                <p className="text-xs font-semibold text-gray-400 mb-2">Case {i + 1}</p>
                                                <div className="text-xs font-mono space-y-1">
                                                    <p><span className="text-gray-500">Input: </span><span className="text-gray-300">{tc.input}</span></p>
                                                    <p><span className="text-gray-500">Expected: </span><span className="text-green-400">{tc.expected}</span></p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div>
                                        {/* Summary */}
                                        <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-semibold ${testResults.every(r => r.passed) ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                                            {testResults.every(r => r.passed)
                                                ? '🎉 All test cases passed! Problem marked as solved!'
                                                : `❌ ${testResults.filter(r => r.passed).length}/${testResults.length} test cases passed`
                                            }
                                        </div>

                                        {testResults.map((result, i) => (
                                            <div key={i} className={`mb-3 border rounded-lg p-3 ${result.passed ? 'border-green-600 bg-green-900 bg-opacity-20' : 'border-red-600 bg-red-900 bg-opacity-20'}`}>
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-xs font-semibold text-gray-300">Test Case {i + 1}</span>
                                                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${result.passed ? 'bg-green-800 text-green-300' : 'bg-red-800 text-red-300'}`}>
                                                        {result.passed ? '✓ Accepted' : '✗ Wrong Answer'}
                                                    </span>
                                                </div>
                                                <div className="text-xs font-mono space-y-2">
                                                    <div>
                                                        <span className="text-gray-500">Input:</span>
                                                        <div className="bg-gray-800 rounded px-2 py-1 mt-1 text-gray-300">{result.input}</div>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-500">Expected Output:</span>
                                                        <div className="bg-gray-800 rounded px-2 py-1 mt-1 text-green-400">{result.expected}</div>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-500">Your Output:</span>
                                                        <div className={`bg-gray-800 rounded px-2 py-1 mt-1 ${result.passed ? 'text-green-400' : 'text-red-400'}`}>
                                                            {result.actual || '(no output)'}
                                                        </div>
                                                    </div>
                                                    {result.error && !result.passed && (
                                                        <div>
                                                            <span className="text-gray-500">Error:</span>
                                                            <div className="bg-gray-800 rounded px-2 py-1 mt-1 text-red-400 whitespace-pre-wrap">{result.error}</div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Bottom Action Bar */}
                        <div className="flex gap-2 px-4 py-3 bg-gray-800 border-t border-gray-700">
                            <button onClick={runCode} disabled={running || !selectedProblem}
                                className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg text-xs font-medium hover:bg-gray-600 disabled:opacity-40 transition-all">
                                {running ? '⏳ Running...' : '▶ Run Code'}
                            </button>
                            <button onClick={runTestCases} disabled={running || !selectedProblem}
                                className="flex-1 py-2 bg-green-700 text-white rounded-lg text-xs font-semibold hover:bg-green-600 disabled:opacity-40 transition-all">
                                {running ? '⏳ Testing...' : '🧪 Submit & Run Tests'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DSA
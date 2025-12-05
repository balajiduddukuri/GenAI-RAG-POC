
import { CodingProblem } from './types';

export const CODING_PROBLEMS: CodingProblem[] = [
    // --- Arrays & Hashing ---
    { id: '1', title: 'Two Sum', difficulty: 'Easy', category: 'Arrays', description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.' },
    { id: '2', title: 'Valid Anagram', difficulty: 'Easy', category: 'Arrays', description: 'Given two strings s and t, return true if t is an anagram of s, and false otherwise.' },
    { id: '3', title: 'Contains Duplicate', difficulty: 'Easy', category: 'Arrays', description: 'Given an integer array nums, return true if any value appears at least twice in the array.' },
    { id: '4', title: 'Group Anagrams', difficulty: 'Medium', category: 'Arrays', description: 'Given an array of strings strs, group the anagrams together.' },
    { id: '5', title: 'Top K Frequent Elements', difficulty: 'Medium', category: 'Arrays', description: 'Given an integer array nums and an integer k, return the k most frequent elements.' },
    { id: '6', title: 'Product of Array Except Self', difficulty: 'Medium', category: 'Arrays', description: 'Return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].' },
    { id: '7', title: 'Longest Consecutive Sequence', difficulty: 'Medium', category: 'Arrays', description: 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.' },
    { id: '8', title: 'Valid Sudoku', difficulty: 'Medium', category: 'Arrays', description: 'Determine if a 9 x 9 Sudoku board is valid.' },
    { id: '9', title: 'Encode and Decode Strings', difficulty: 'Medium', category: 'Arrays', description: 'Design an algorithm to encode a list of strings to a string and decode a string to a list of strings.' },
    { id: '10', title: 'Find All Numbers Disappeared in an Array', difficulty: 'Easy', category: 'Arrays', description: 'Given an array nums of n integers where nums[i] is in the range [1, n], return an array of all the integers in the range [1, n] that do not appear in nums.' },
    { id: '11', title: 'Majority Element', difficulty: 'Easy', category: 'Arrays', description: 'Given an array nums of size n, return the majority element.' },
    { id: '12', title: 'Sort Colors', difficulty: 'Medium', category: 'Arrays', description: 'Given an array nums with n objects colored red, white, or blue, sort them in-place.' },
    { id: '13', title: 'Next Permutation', difficulty: 'Medium', category: 'Arrays', description: 'Implement next permutation, which rearranges numbers into the lexicographically next greater permutation of numbers.' },
    { id: '14', title: 'Subarray Sum Equals K', difficulty: 'Medium', category: 'Arrays', description: 'Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k.' },
    { id: '15', title: 'First Missing Positive', difficulty: 'Hard', category: 'Arrays', description: 'Given an unsorted integer array nums, return the smallest missing positive integer.' },

    // --- Two Pointers ---
    { id: '16', title: 'Valid Palindrome', difficulty: 'Easy', category: 'Two Pointers', description: 'Given a string s, return true if it is a palindrome, considering only alphanumeric characters and ignoring cases.' },
    { id: '17', title: '3Sum', difficulty: 'Medium', category: 'Two Pointers', description: 'Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.' },
    { id: '18', title: 'Container With Most Water', difficulty: 'Medium', category: 'Two Pointers', description: 'Find two lines that together with the x-axis form a container, such that the container contains the most water.' },
    { id: '19', title: 'Trapping Rain Water', difficulty: 'Hard', category: 'Two Pointers', description: 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.' },
    { id: '20', title: 'Two Sum II - Input Array Is Sorted', difficulty: 'Medium', category: 'Two Pointers', description: 'Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number.' },

    // --- Sliding Window ---
    { id: '21', title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', category: 'Sliding Window', description: 'You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.' },
    { id: '22', title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'Sliding Window', description: 'Given a string s, find the length of the longest substring without repeating characters.' },
    { id: '23', title: 'Longest Repeating Character Replacement', difficulty: 'Medium', category: 'Sliding Window', description: 'You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.' },
    { id: '24', title: 'Permutation in String', difficulty: 'Medium', category: 'Sliding Window', description: 'Given two strings s1 and s2, return true if s2 contains a permutation of s1.' },
    { id: '25', title: 'Minimum Window Substring', difficulty: 'Hard', category: 'Sliding Window', description: 'Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window.' },
    { id: '26', title: 'Sliding Window Maximum', difficulty: 'Hard', category: 'Sliding Window', description: 'You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right.' },

    // --- Stack ---
    { id: '27', title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stack', description: 'Given a string s containing just the characters (), {}, [], determine if the input string is valid.' },
    { id: '28', title: 'Min Stack', difficulty: 'Medium', category: 'Stack', description: 'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.' },
    { id: '29', title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', category: 'Stack', description: 'Evaluate the value of an arithmetic expression in Reverse Polish Notation.' },
    { id: '30', title: 'Generate Parentheses', difficulty: 'Medium', category: 'Stack', description: 'Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.' },
    { id: '31', title: 'Daily Temperatures', difficulty: 'Medium', category: 'Stack', description: 'Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature.' },
    { id: '32', title: 'Car Fleet', difficulty: 'Medium', category: 'Stack', description: 'Calculate how many car fleets will arrive at the destination.' },
    { id: '33', title: 'Largest Rectangle in Histogram', difficulty: 'Hard', category: 'Stack', description: 'Given an array of integers heights representing the histogram\'s bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.' },

    // --- Binary Search ---
    { id: '34', title: 'Binary Search', difficulty: 'Easy', category: 'Binary Search', description: 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums.' },
    { id: '35', title: 'Search a 2D Matrix', difficulty: 'Medium', category: 'Binary Search', description: 'Write an efficient algorithm that searches for a value target in an m x n integer matrix matrix.' },
    { id: '36', title: 'Koko Eating Bananas', difficulty: 'Medium', category: 'Binary Search', description: 'Return the minimum integer k such that Koko can eat all the bananas within h hours.' },
    { id: '37', title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', category: 'Binary Search', description: 'Given the sorted rotated array nums of unique elements, return the minimum element of this array.' },
    { id: '38', title: 'Search in Rotated Sorted Array', difficulty: 'Medium', category: 'Binary Search', description: 'Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums.' },
    { id: '39', title: 'Time Based Key-Value Store', difficulty: 'Medium', category: 'Binary Search', description: 'Design a time-based key-value data structure that can store multiple values for the same key at different time stamps and retrieve the key\'s value at a certain timestamp.' },
    { id: '40', title: 'Median of Two Sorted Arrays', difficulty: 'Hard', category: 'Binary Search', description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.' },

    // --- Linked List ---
    { id: '41', title: 'Reverse Linked List', difficulty: 'Easy', category: 'Linked List', description: 'Given the head of a singly linked list, reverse the list, and return the reversed list.' },
    { id: '42', title: 'Merge Two Sorted Lists', difficulty: 'Easy', category: 'Linked List', description: 'You are given the heads of two sorted linked lists list1 and list2. Merge the two lists in a one sorted list.' },
    { id: '43', title: 'Reorder List', difficulty: 'Medium', category: 'Linked List', description: 'You are given the head of a singly linked-list. The list can be represented as: L0 → L1 → … → Ln - 1 → Ln. Reorder the list to be on the following form: L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …' },
    { id: '44', title: 'Remove Nth Node From End of List', difficulty: 'Medium', category: 'Linked List', description: 'Given the head of a linked list, remove the nth node from the end of the list and return its head.' },
    { id: '45', title: 'Copy List with Random Pointer', difficulty: 'Medium', category: 'Linked List', description: 'Construct a deep copy of the list.' },
    { id: '46', title: 'Add Two Numbers', difficulty: 'Medium', category: 'Linked List', description: 'You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order.' },
    { id: '47', title: 'Linked List Cycle', difficulty: 'Easy', category: 'Linked List', description: 'Given head, the head of a linked list, determine if the linked list has a cycle in it.' },
    { id: '48', title: 'Find the Duplicate Number', difficulty: 'Medium', category: 'Linked List', description: 'Given an array of integers nums containing n + 1 integers where each integer is in the range [1, n] inclusive. There is only one repeated number in nums, return this repeated number.' },
    { id: '49', title: 'LRU Cache', difficulty: 'Medium', category: 'Linked List', description: 'Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.' },
    { id: '50', title: 'Merge k Sorted Lists', difficulty: 'Hard', category: 'Linked List', description: 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.' },

    // --- Trees ---
    { id: '51', title: 'Invert Binary Tree', difficulty: 'Easy', category: 'Trees', description: 'Given the root of a binary tree, invert the tree, and return its root.' },
    { id: '52', title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', category: 'Trees', description: 'Given the root of a binary tree, return its maximum depth.' },
    { id: '53', title: 'Diameter of Binary Tree', difficulty: 'Easy', category: 'Trees', description: 'Given the root of a binary tree, return the length of the diameter of the tree.' },
    { id: '54', title: 'Balanced Binary Tree', difficulty: 'Easy', category: 'Trees', description: 'Given a binary tree, determine if it is height-balanced.' },
    { id: '55', title: 'Same Tree', difficulty: 'Easy', category: 'Trees', description: 'Given the roots of two binary trees p and q, write a function to check if they are the same or not.' },
    { id: '56', title: 'Subtree of Another Tree', difficulty: 'Easy', category: 'Trees', description: 'Given the roots of two binary trees root and subRoot, return true if there is a subtree of root with the same structure and node values of subRoot and false otherwise.' },
    { id: '57', title: 'Lowest Common Ancestor of a Binary Search Tree', difficulty: 'Medium', category: 'Trees', description: 'Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.' },
    { id: '58', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', category: 'Trees', description: 'Given the root of a binary tree, return the level order traversal of its nodes\' values.' },
    { id: '59', title: 'Validate Binary Search Tree', difficulty: 'Medium', category: 'Trees', description: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST).' },
    { id: '60', title: 'Kth Smallest Element in a BST', difficulty: 'Medium', category: 'Trees', description: 'Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.' },
    { id: '61', title: 'Construct Binary Tree from Preorder and Inorder Traversal', difficulty: 'Medium', category: 'Trees', description: 'Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree.' },
    { id: '62', title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', category: 'Trees', description: 'Given the root of a binary tree, return the maximum path sum of any non-empty path.' },
    { id: '63', title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', category: 'Trees', description: 'Design an algorithm to serialize and deserialize a binary tree.' },
    { id: '64', title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', category: 'Trees', description: 'A trie (pronounced as "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings.' },

    // --- Heap / Priority Queue ---
    { id: '65', title: 'Kth Largest Element in a Stream', difficulty: 'Easy', category: 'Heap', description: 'Design a class to find the kth largest element in a stream.' },
    { id: '66', title: 'Last Stone Weight', difficulty: 'Easy', category: 'Heap', description: 'We have a collection of stones, each stone has a positive integer weight. Each turn, we choose the two heaviest stones and smash them together.' },
    { id: '67', title: 'K Closest Points to Origin', difficulty: 'Medium', category: 'Heap', description: 'Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane and an integer k, return the k closest points to the origin (0, 0).' },
    { id: '68', title: 'Kth Largest Element in an Array', difficulty: 'Medium', category: 'Heap', description: 'Given an integer array nums and an integer k, return the kth largest element in the array.' },
    { id: '69', title: 'Task Scheduler', difficulty: 'Medium', category: 'Heap', description: 'Given a characters array tasks, representing the tasks a CPU needs to do, where each letter represents a different task.' },
    { id: '70', title: 'Design Twitter', difficulty: 'Medium', category: 'Heap', description: 'Design a simplified version of Twitter where users can post tweets, follow/unfollow another user and is able to see the 10 most recent tweets in the user\'s news feed.' },

    // --- Graphs ---
    { id: '71', title: 'Number of Islands', difficulty: 'Medium', category: 'Graphs', description: 'Given an m x n 2D binary grid grid which represents a map of \'1\'s (land) and \'0\'s (water), return the number of islands.' },
    { id: '72', title: 'Max Area of Island', difficulty: 'Medium', category: 'Graphs', description: 'You are given an m x n binary matrix grid. An island is a group of 1s (representing land) connected 4-directionally (horizontal or vertical).' },
    { id: '73', title: 'Clone Graph', difficulty: 'Medium', category: 'Graphs', description: 'Given a reference of a node in a connected undirected graph. Return a deep copy (clone) of the graph.' },
    { id: '74', title: 'Rotting Oranges', difficulty: 'Medium', category: 'Graphs', description: 'You are given an m x n grid where each cell can have one of three values: 0 (empty), 1 (fresh orange), or 2 (rotten orange).' },
    { id: '75', title: 'Pacific Atlantic Water Flow', difficulty: 'Medium', category: 'Graphs', description: 'There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean.' },
    { id: '76', title: 'Surrounded Regions', difficulty: 'Medium', category: 'Graphs', description: 'Given an m x n matrix board containing \'X\' and \'O\', capture all regions that are 4-directionally surrounded by \'X\'.' },
    { id: '77', title: 'Course Schedule', difficulty: 'Medium', category: 'Graphs', description: 'There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai.' },
    { id: '78', title: 'Redundant Connection', difficulty: 'Medium', category: 'Graphs', description: 'In this problem, a tree is an undirected graph that is connected and has no cycles.' },
    { id: '79', title: 'Word Ladder', difficulty: 'Hard', category: 'Graphs', description: 'A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words such that every adjacent pair of words differs by a single letter.' },

    // --- DP (1D) ---
    { id: '80', title: 'Climbing Stairs', difficulty: 'Easy', category: '1D DP', description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?' },
    { id: '81', title: 'Min Cost Climbing Stairs', difficulty: 'Easy', category: '1D DP', description: 'You are given an integer array cost where cost[i] is the cost of ith step on a staircase.' },
    { id: '82', title: 'House Robber', difficulty: 'Medium', category: '1D DP', description: 'You are a professional robber planning to rob houses along a street. Adjacent houses have security systems connected.' },
    { id: '83', title: 'House Robber II', difficulty: 'Medium', category: '1D DP', description: 'You are a professional robber planning to rob houses along a street. The houses are arranged in a circle.' },
    { id: '84', title: 'Longest Palindromic Substring', difficulty: 'Medium', category: '1D DP', description: 'Given a string s, return the longest palindromic substring in s.' },
    { id: '85', title: 'Palindromic Substrings', difficulty: 'Medium', category: '1D DP', description: 'Given a string s, return the number of palindromic substrings in it.' },
    { id: '86', title: 'Decode Ways', difficulty: 'Medium', category: '1D DP', description: 'A message containing letters from A-Z can be encoded into numbers using the mapping A->1, ..., Z->26.' },
    { id: '87', title: 'Coin Change', difficulty: 'Medium', category: '1D DP', description: 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.' },
    { id: '88', title: 'Maximum Product Subarray', difficulty: 'Medium', category: '1D DP', description: 'Given an integer array nums, find a contiguous non-empty subarray within the array that has the largest product, and return the product.' },
    { id: '89', title: 'Word Break', difficulty: 'Medium', category: '1D DP', description: 'Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.' },
    { id: '90', title: 'Longest Increasing Subsequence', difficulty: 'Medium', category: '1D DP', description: 'Given an integer array nums, return the length of the longest strictly increasing subsequence.' },

    // --- DP (2D) ---
    { id: '91', title: 'Unique Paths', difficulty: 'Medium', category: '2D DP', description: 'There is a robot on an m x n grid. The robot is initially located at the top-left corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]).' },
    { id: '92', title: 'Longest Common Subsequence', difficulty: 'Medium', category: '2D DP', description: 'Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.' },
    { id: '93', title: 'Best Time to Buy and Sell Stock with Cooldown', difficulty: 'Medium', category: '2D DP', description: 'You are given an array prices where prices[i] is the price of a given stock on the ith day.' },
    { id: '94', title: 'Target Sum', difficulty: 'Medium', category: '2D DP', description: 'You are given an integer array nums and an integer target.' },
    { id: '95', title: 'Interleaving String', difficulty: 'Medium', category: '2D DP', description: 'Given strings s1, s2, and s3, find whether s3 is formed by an interleaving of s1 and s2.' },
    { id: '96', title: 'Longest Increasing Path in a Matrix', difficulty: 'Hard', category: '2D DP', description: 'Given an m x n integers matrix, return the length of the longest increasing path in matrix.' },
    { id: '97', title: 'Distinct Subsequences', difficulty: 'Hard', category: '2D DP', description: 'Given two strings s and t, return the number of distinct subsequences of s which equals t.' },
    { id: '98', title: 'Edit Distance', difficulty: 'Hard', category: '2D DP', description: 'Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2.' },

    // --- Bit Manipulation ---
    { id: '99', title: 'Number of 1 Bits', difficulty: 'Easy', category: 'Bit Manipulation', description: 'Write a function that takes an unsigned integer and returns the number of \'1\' bits it has (also known as the Hamming weight).' },
    { id: '100', title: 'Counting Bits', difficulty: 'Easy', category: 'Bit Manipulation', description: 'Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1\'s in the binary representation of i.' }
];

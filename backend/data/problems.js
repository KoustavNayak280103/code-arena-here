/* ───────────────────────────────────────────────────────
   Problems database
   Each problem has:
     - id, title, difficulty, tags
     - description (markdown-lite), inputFormat, outputFormat, constraints, examples
     - testCases  — visible:true shown to user, false = hidden during Submit
     - starterCode — per language template
─────────────────────────────────────────────────────── */

const problems = [

  /* ════════════════════════════ EASY ════════════════════════════ */

  {
    id: "add-two-numbers",
    title: "Add Two Numbers",
    difficulty: "Easy",
    tags: ["Math", "I/O"],
    description:
      "Given two integers **A** and **B** on a single line, output their sum.",
    inputFormat: "One line with two space-separated integers A and B.",
    outputFormat: "One integer — the sum of A and B.",
    constraints: ["-10⁹ ≤ A, B ≤ 10⁹"],
    examples: [
      { input: "3 5",   output: "8",  explanation: "3 + 5 = 8" },
      { input: "-5 5",  output: "0",  explanation: "-5 + 5 = 0" },
    ],
    testCases: [
      { input: "3 5",           expected: "8",       visible: true  },
      { input: "10 20",         expected: "30",      visible: true  },
      { input: "-5 5",          expected: "0",       visible: false },
      { input: "1000000 2000000", expected: "3000000", visible: false },
      { input: "0 0",           expected: "0",       visible: false },
    ],
    starterCode: {
      python: `a, b = map(int, input().split())\n# Your solution here\nprint(a + b)\n`,
      javascript: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst [a, b] = lines[0].split(' ').map(Number);\n// Your solution here\nconsole.log(a + b);\n`,
      cpp: `#include<iostream>\nusing namespace std;\nint main(){\n    long long a,b;\n    cin>>a>>b;\n    // Your solution here\n    cout<<a+b<<endl;\n}\n`,
      java: `import java.util.Scanner;\npublic class Solution{\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        long a=sc.nextLong(), b=sc.nextLong();\n        // Your solution here\n        System.out.println(a+b);\n    }\n}\n`,
    },
  },

  {
    id: "palindrome-check",
    title: "Palindrome Check",
    difficulty: "Easy",
    tags: ["Strings", "Two Pointers"],
    description:
      "Given a string **S**, print **YES** if it is a palindrome (reads the same forwards and backwards), otherwise print **NO**. Comparison is case-sensitive.",
    inputFormat: "One line containing string S (no spaces).",
    outputFormat: '"YES" or "NO".',
    constraints: ["1 ≤ |S| ≤ 10⁵", "Printable ASCII characters only"],
    examples: [
      { input: "racecar", output: "YES", explanation: "Reads the same both ways" },
      { input: "hello",   output: "NO",  explanation: '"hello" ≠ "olleh"' },
    ],
    testCases: [
      { input: "racecar", expected: "YES", visible: true  },
      { input: "hello",   expected: "NO",  visible: true  },
      { input: "madam",   expected: "YES", visible: false },
      { input: "abcba",   expected: "YES", visible: false },
      { input: "world",   expected: "NO",  visible: false },
    ],
    starterCode: {
      python: `s = input().strip()\n# Your solution here\nprint("YES" if s == s[::-1] else "NO")\n`,
      javascript: `const s = require('fs').readFileSync('/dev/stdin','utf8').trim();\n// Your solution here\nconsole.log(s === s.split('').reverse().join('') ? 'YES' : 'NO');\n`,
      cpp: `#include<iostream>\n#include<string>\n#include<algorithm>\nusing namespace std;\nint main(){\n    string s; cin>>s;\n    string r=s; reverse(r.begin(),r.end());\n    // Your solution here\n    cout<<(s==r?"YES":"NO")<<endl;\n}\n`,
      java: `import java.util.Scanner;\npublic class Solution{\n    public static void main(String[] args){\n        String s=new Scanner(System.in).nextLine().trim();\n        String r=new StringBuilder(s).reverse().toString();\n        // Your solution here\n        System.out.println(s.equals(r)?"YES":"NO");\n    }\n}\n`,
    },
  },

  {
    id: "fizzbuzz",
    title: "FizzBuzz",
    difficulty: "Easy",
    tags: ["Math", "Conditionals"],
    description:
      "Print numbers **1 to N**.\n- If divisible by **3**: print `Fizz`\n- If divisible by **5**: print `Buzz`\n- If divisible by **both 3 and 5**: print `FizzBuzz`\n- Otherwise: print the number.",
    inputFormat: "One integer N.",
    outputFormat: "N lines — each a number or the appropriate word.",
    constraints: ["1 ≤ N ≤ 10⁴"],
    examples: [
      {
        input: "5",
        output: "1\n2\nFizz\n4\nBuzz",
        explanation: "3→Fizz, 5→Buzz",
      },
    ],
    testCases: [
      { input: "5",  expected: "1\n2\nFizz\n4\nBuzz", visible: true  },
      { input: "3",  expected: "1\n2\nFizz",           visible: true  },
      { input: "15", expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz", visible: false },
      { input: "1",  expected: "1",                    visible: false },
      { input: "20", expected: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz", visible: false },
    ],
    starterCode: {
      python: `n = int(input())\nfor i in range(1, n+1):\n    # Your solution here\n    if i%15==0: print("FizzBuzz")\n    elif i%3==0: print("Fizz")\n    elif i%5==0: print("Buzz")\n    else: print(i)\n`,
      javascript: `const n=parseInt(require('fs').readFileSync('/dev/stdin','utf8').trim());\nconst out=[];\nfor(let i=1;i<=n;i++){\n    // Your solution here\n    if(i%15===0) out.push('FizzBuzz');\n    else if(i%3===0) out.push('Fizz');\n    else if(i%5===0) out.push('Buzz');\n    else out.push(String(i));\n}\nconsole.log(out.join('\\n'));\n`,
      cpp: `#include<iostream>\nusing namespace std;\nint main(){\n    int n; cin>>n;\n    for(int i=1;i<=n;i++){\n        // Your solution here\n        if(i%15==0) cout<<"FizzBuzz\\n";\n        else if(i%3==0) cout<<"Fizz\\n";\n        else if(i%5==0) cout<<"Buzz\\n";\n        else cout<<i<<"\\n";\n    }\n}\n`,
      java: `import java.util.Scanner;\npublic class Solution{\n    public static void main(String[] args){\n        int n=new Scanner(System.in).nextInt();\n        StringBuilder sb=new StringBuilder();\n        for(int i=1;i<=n;i++){\n            // Your solution here\n            if(i%15==0) sb.append("FizzBuzz");\n            else if(i%3==0) sb.append("Fizz");\n            else if(i%5==0) sb.append("Buzz");\n            else sb.append(i);\n            if(i<n) sb.append('\\n');\n        }\n        System.out.println(sb);\n    }\n}\n`,
    },
  },

  /* ════════════════════════════ MEDIUM ════════════════════════════ */

  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Medium",
    tags: ["Array", "Hash Map"],
    description:
      "Given an array of **N** integers and a **target** value, return the **two 0-based indices** (ascending order, space-separated) of the elements that sum to the target.\n\nExactly one solution exists.",
    inputFormat:
      "Line 1: N\nLine 2: N space-separated integers\nLine 3: target",
    outputFormat: "Two space-separated indices (smaller first).",
    constraints: ["2 ≤ N ≤ 10⁴", "-10⁹ ≤ nums[i], target ≤ 10⁹"],
    examples: [
      { input: "4\n2 7 11 15\n9", output: "0 1", explanation: "nums[0]+nums[1] = 2+7 = 9" },
      { input: "3\n3 2 4\n6",     output: "1 2", explanation: "nums[1]+nums[2] = 2+4 = 6" },
    ],
    testCases: [
      { input: "4\n2 7 11 15\n9", expected: "0 1", visible: true  },
      { input: "3\n3 2 4\n6",     expected: "1 2", visible: true  },
      { input: "2\n3 3\n6",       expected: "0 1", visible: false },
      { input: "5\n1 2 3 4 5\n9", expected: "3 4", visible: false },
      { input: "4\n0 4 3 0\n0",   expected: "0 3", visible: false },
    ],
    starterCode: {
      python: `import sys\ndata = sys.stdin.read().split()\nn = int(data[0])\nnums = list(map(int, data[1:n+1]))\ntarget = int(data[n+1])\n# Your solution here — O(n) with a hash map\nseen = {}\nfor i, x in enumerate(nums):\n    if target - x in seen:\n        a, b = seen[target-x], i\n        print(min(a,b), max(a,b))\n        break\n    seen[x] = i\n`,
      javascript: `const data=require('fs').readFileSync('/dev/stdin','utf8').trim().split(/\\s+/);\nconst n=+data[0], nums=data.slice(1,n+1).map(Number), target=+data[n+1];\n// Your solution here\nconst seen=new Map();\nfor(let i=0;i<n;i++){\n    const c=target-nums[i];\n    if(seen.has(c)){const a=seen.get(c);console.log(Math.min(a,i)+' '+Math.max(a,i));process.exit();}\n    seen.set(nums[i],i);\n}\n`,
      cpp: `#include<iostream>\n#include<vector>\n#include<unordered_map>\nusing namespace std;\nint main(){\n    int n; cin>>n;\n    vector<long long> nums(n);\n    for(auto& x:nums) cin>>x;\n    long long t; cin>>t;\n    // Your solution here\n    unordered_map<long long,int> seen;\n    for(int i=0;i<n;i++){\n        long long c=t-nums[i];\n        if(seen.count(c)){int a=seen[c];cout<<min(a,i)<<' '<<max(a,i)<<endl;return 0;}\n        seen[nums[i]]=i;\n    }\n}\n`,
      java: `import java.util.*;\npublic class Solution{\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt();\n        long[] nums=new long[n];\n        for(int i=0;i<n;i++) nums[i]=sc.nextLong();\n        long t=sc.nextLong();\n        // Your solution here\n        Map<Long,Integer> seen=new HashMap<>();\n        for(int i=0;i<n;i++){\n            long c=t-nums[i];\n            if(seen.containsKey(c)){int a=seen.get(c);System.out.println(Math.min(a,i)+\" \"+Math.max(a,i));return;}\n            seen.put(nums[i],i);\n        }\n    }\n}\n`,
    },
  },

  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Medium",
    tags: ["Stack", "Strings"],
    description:
      "Given a string of bracket characters `( ) { } [ ]`, determine if it is **valid**.\n\nRules:\n- Every opening bracket must be closed by the same type.\n- Brackets must be closed in the correct order.",
    inputFormat: "One line — a string of bracket characters only.",
    outputFormat: '"YES" if valid, "NO" otherwise.',
    constraints: ["1 ≤ |S| ≤ 10⁴"],
    examples: [
      { input: "()[]{}", output: "YES", explanation: "All brackets close correctly" },
      { input: "(]",     output: "NO",  explanation: "Type mismatch" },
      { input: "([)]",   output: "NO",  explanation: "Out-of-order closing" },
    ],
    testCases: [
      { input: "()",     expected: "YES", visible: true  },
      { input: "()[]{}", expected: "YES", visible: true  },
      { input: "(]",     expected: "NO",  visible: false },
      { input: "([)]",   expected: "NO",  visible: false },
      { input: "{[]}",   expected: "YES", visible: false },
    ],
    starterCode: {
      python: `s = input().strip()\n# Your solution here\nstack, pairs = [], {')':'(', '}':'{', ']':'['}\nfor ch in s:\n    if ch in '({[': stack.append(ch)\n    elif not stack or stack[-1] != pairs[ch]: print("NO"); exit()\n    else: stack.pop()\nprint("YES" if not stack else "NO")\n`,
      javascript: `const s=require('fs').readFileSync('/dev/stdin','utf8').trim();\n// Your solution here\nconst stack=[],p={')':'(', '}':'{', ']':'['};\nfor(const c of s){\n    if('({['.includes(c)) stack.push(c);\n    else if(!stack.length||stack[stack.length-1]!==p[c]){console.log('NO');process.exit();}\n    else stack.pop();\n}\nconsole.log(stack.length===0?'YES':'NO');\n`,
      cpp: `#include<iostream>\n#include<stack>\n#include<unordered_map>\nusing namespace std;\nint main(){\n    string s; cin>>s;\n    stack<char> st;\n    unordered_map<char,char> p={{')',  '('},  {'}', '{'}, {']', '['}};\n    for(char c:s){\n        if(c=='('||c=='{'||c=='[') st.push(c);\n        else if(st.empty()||st.top()!=p[c]){cout<<"NO\\n";return 0;}\n        else st.pop();\n    }\n    cout<<(st.empty()?"YES":"NO")<<"\\n";\n}\n`,
      java: `import java.util.*;\npublic class Solution{\n    public static void main(String[] args){\n        String s=new Scanner(System.in).nextLine().trim();\n        Deque<Character> st=new ArrayDeque<>();\n        Map<Character,Character> p=Map.of(')','(', '}','{', ']','[');\n        for(char c:s.toCharArray()){\n            if(c=='('||c=='{'||c=='[') st.push(c);\n            else if(st.isEmpty()||st.peek()!=p.get(c)){System.out.println("NO");return;}\n            else st.pop();\n        }\n        System.out.println(st.isEmpty()?"YES":"NO");\n    }\n}\n`,
    },
  },

  {
    id: "max-subarray",
    title: "Maximum Subarray Sum",
    difficulty: "Medium",
    tags: ["DP", "Kadane's Algorithm"],
    description:
      "Find the contiguous subarray (at least one element) with the **largest sum** and return that sum.\n\nThis is the classic **Kadane's Algorithm** problem.",
    inputFormat: "Line 1: N\nLine 2: N space-separated integers.",
    outputFormat: "One integer — the maximum subarray sum.",
    constraints: ["1 ≤ N ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴"],
    examples: [
      { input: "9\n-2 1 -3 4 -1 2 1 -5 4", output: "6", explanation: "[4,-1,2,1] sums to 6" },
      { input: "5\n5 4 -1 7 8",             output: "23", explanation: "Entire array sums to 23" },
    ],
    testCases: [
      { input: "9\n-2 1 -3 4 -1 2 1 -5 4", expected: "6",  visible: true  },
      { input: "5\n5 4 -1 7 8",             expected: "23", visible: true  },
      { input: "3\n-1 -2 -3",               expected: "-1", visible: false },
      { input: "5\n1 2 3 -2 5",             expected: "9",  visible: false },
      { input: "6\n-2 -3 4 -1 -2 1",        expected: "4",  visible: false },
    ],
    starterCode: {
      python: `import sys\ndata=sys.stdin.read().split()\nn=int(data[0]); nums=list(map(int,data[1:]))\n# Your solution here — Kadane's O(n)\ncurr=best=nums[0]\nfor x in nums[1:]:\n    curr=max(x, curr+x)\n    best=max(best, curr)\nprint(best)\n`,
      javascript: `const data=require('fs').readFileSync('/dev/stdin','utf8').trim().split(/\\s+/);\nconst n=+data[0], nums=data.slice(1).map(Number);\n// Your solution here\nlet curr=nums[0], best=nums[0];\nfor(let i=1;i<n;i++){curr=Math.max(nums[i],curr+nums[i]);best=Math.max(best,curr);}\nconsole.log(best);\n`,
      cpp: `#include<iostream>\n#include<vector>\nusing namespace std;\nint main(){\n    int n; cin>>n;\n    vector<int> a(n); for(auto& x:a) cin>>x;\n    // Your solution here\n    int curr=a[0],best=a[0];\n    for(int i=1;i<n;i++){curr=max(a[i],curr+a[i]);best=max(best,curr);}\n    cout<<best<<endl;\n}\n`,
      java: `import java.util.*;\npublic class Solution{\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] a=new int[n];\n        for(int i=0;i<n;i++) a[i]=sc.nextInt();\n        // Your solution here\n        int curr=a[0],best=a[0];\n        for(int i=1;i<n;i++){curr=Math.max(a[i],curr+a[i]);best=Math.max(best,curr);}\n        System.out.println(best);\n    }\n}\n`,
    },
  },

  /* ════════════════════════════ HARD ════════════════════════════ */

  {
    id: "trapping-rain-water",
    title: "Trapping Rain Water",
    difficulty: "Hard",
    tags: ["Two Pointers", "DP", "Array"],
    description:
      "Given **N** non-negative integers representing an elevation map (each bar has width 1), compute how much water it can trap after raining.\n\nUse the **two-pointer** approach for O(n) time and O(1) space.",
    inputFormat: "Line 1: N\nLine 2: N space-separated non-negative integers.",
    outputFormat: "One integer — total units of water trapped.",
    constraints: ["1 ≤ N ≤ 3×10⁴", "0 ≤ height[i] ≤ 10⁵"],
    examples: [
      { input: "12\n0 1 0 2 1 0 1 3 2 1 2 1", output: "6", explanation: "Classic example — traps 6 units" },
      { input: "4\n4 2 0 3",                   output: "4", explanation: "Traps 4 units total" },
    ],
    testCases: [
      { input: "12\n0 1 0 2 1 0 1 3 2 1 2 1", expected: "6", visible: true  },
      { input: "4\n4 2 0 3",                   expected: "4", visible: true  },
      { input: "6\n0 1 0 2 1 0",               expected: "1", visible: false },
      { input: "5\n3 0 2 0 4",                 expected: "7", visible: false },
      { input: "3\n1 0 1",                     expected: "1", visible: false },
    ],
    starterCode: {
      python: `import sys\ndata=sys.stdin.read().split()\nn=int(data[0]); h=list(map(int,data[1:]))\n# Your solution here — two-pointer O(n) O(1)\nl,r,lm,rm,ans=0,n-1,0,0,0\nwhile l<r:\n    if h[l]<h[r]:\n        if h[l]>=lm: lm=h[l]\n        else: ans+=lm-h[l]\n        l+=1\n    else:\n        if h[r]>=rm: rm=h[r]\n        else: ans+=rm-h[r]\n        r-=1\nprint(ans)\n`,
      javascript: `const data=require('fs').readFileSync('/dev/stdin','utf8').trim().split(/\\s+/);\nconst n=+data[0],h=data.slice(1).map(Number);\n// Your solution here\nlet l=0,r=n-1,lm=0,rm=0,ans=0;\nwhile(l<r){\n    if(h[l]<h[r]){h[l]>=lm?lm=h[l]:ans+=lm-h[l];l++;}\n    else{h[r]>=rm?rm=h[r]:ans+=rm-h[r];r--;}\n}\nconsole.log(ans);\n`,
      cpp: `#include<iostream>\n#include<vector>\nusing namespace std;\nint main(){\n    int n; cin>>n;\n    vector<int> h(n); for(auto& x:h) cin>>x;\n    // Your solution here\n    int l=0,r=n-1,lm=0,rm=0,ans=0;\n    while(l<r){\n        if(h[l]<h[r]){h[l]>=lm?lm=h[l]:ans+=lm-h[l];l++;}\n        else{h[r]>=rm?rm=h[r]:ans+=rm-h[r];r--;}\n    }\n    cout<<ans<<endl;\n}\n`,
      java: `import java.util.*;\npublic class Solution{\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] h=new int[n];\n        for(int i=0;i<n;i++) h[i]=sc.nextInt();\n        // Your solution here\n        int l=0,r=n-1,lm=0,rm=0,ans=0;\n        while(l<r){\n            if(h[l]<h[r]){if(h[l]>=lm)lm=h[l];else ans+=lm-h[l];l++;}\n            else{if(h[r]>=rm)rm=h[r];else ans+=rm-h[r];r--;}\n        }\n        System.out.println(ans);\n    }\n}\n`,
    },
  },

  {
    id: "longest-increasing-subsequence",
    title: "Longest Increasing Subsequence",
    difficulty: "Hard",
    tags: ["DP", "Binary Search"],
    description:
      "Given an array of **N** integers, return the length of the **longest strictly increasing subsequence** (LIS).\n\nA subsequence is formed by deleting some (possibly none) elements without changing the order of the remaining elements.",
    inputFormat: "Line 1: N\nLine 2: N space-separated integers.",
    outputFormat: "One integer — the length of the LIS.",
    constraints: ["1 ≤ N ≤ 2500", "-10⁴ ≤ nums[i] ≤ 10⁴"],
    examples: [
      { input: "8\n10 9 2 5 3 7 101 18", output: "4", explanation: "LIS = [2,3,7,101] or [2,5,7,101]" },
      { input: "4\n0 1 0 3",             output: "3", explanation: "LIS = [0,1,3]" },
    ],
    testCases: [
      { input: "8\n10 9 2 5 3 7 101 18", expected: "4", visible: true  },
      { input: "4\n0 1 0 3",             expected: "3", visible: true  },
      { input: "6\n7 7 7 7 7 7",         expected: "1", visible: false },
      { input: "5\n1 2 3 4 5",           expected: "5", visible: false },
      { input: "5\n5 4 3 2 1",           expected: "1", visible: false },
    ],
    starterCode: {
      python: `import sys, bisect\ndata=sys.stdin.read().split()\nn=int(data[0]); nums=list(map(int,data[1:]))\n# Your solution here — O(n log n) patience sort\ntails=[]\nfor x in nums:\n    pos=bisect.bisect_left(tails,x)\n    if pos==len(tails): tails.append(x)\n    else: tails[pos]=x\nprint(len(tails))\n`,
      javascript: `const data=require('fs').readFileSync('/dev/stdin','utf8').trim().split(/\\s+/);\nconst n=+data[0],nums=data.slice(1).map(Number);\n// Your solution here\nfunction bisectLeft(a,v){let lo=0,hi=a.length;while(lo<hi){const m=(lo+hi)>>1;a[m]<v?lo=m+1:hi=m;}return lo;}\nconst tails=[];\nfor(const x of nums){const p=bisectLeft(tails,x);p===tails.length?tails.push(x):tails[p]=x;}\nconsole.log(tails.length);\n`,
      cpp: `#include<iostream>\n#include<vector>\n#include<algorithm>\nusing namespace std;\nint main(){\n    int n; cin>>n;\n    vector<int> a(n); for(auto& x:a) cin>>x;\n    // Your solution here\n    vector<int> tails;\n    for(int x:a){\n        auto it=lower_bound(tails.begin(),tails.end(),x);\n        if(it==tails.end()) tails.push_back(x);\n        else *it=x;\n    }\n    cout<<tails.size()<<endl;\n}\n`,
      java: `import java.util.*;\npublic class Solution{\n    static int bl(List<Integer> a,int v){\n        int lo=0,hi=a.size();\n        while(lo<hi){int m=(lo+hi)/2;if(a.get(m)<v)lo=m+1;else hi=m;}return lo;\n    }\n    public static void main(String[] args){\n        Scanner sc=new Scanner(System.in);\n        int n=sc.nextInt(); int[] a=new int[n];\n        for(int i=0;i<n;i++) a[i]=sc.nextInt();\n        // Your solution here\n        List<Integer> tails=new ArrayList<>();\n        for(int x:a){int p=bl(tails,x);if(p==tails.size())tails.add(x);else tails.set(p,x);}\n        System.out.println(tails.size());\n    }\n}\n`,
    },
  },

  {
    id: "n-queens-count",
    title: "N-Queens Count",
    difficulty: "Hard",
    tags: ["Backtracking", "Recursion"],
    description:
      "The **N-Queens** problem asks to place **N** non-attacking queens on an **N×N** chessboard.\n\nReturn the **total number of distinct solutions**.\n\nTwo solutions are distinct if any queen occupies a different square.",
    inputFormat: "One integer N.",
    outputFormat: "One integer — the number of distinct solutions.",
    constraints: ["1 ≤ N ≤ 10"],
    examples: [
      { input: "4", output: "2",  explanation: "Two distinct arrangements exist for 4×4" },
      { input: "1", output: "1",  explanation: "One queen on a 1×1 board — always valid" },
    ],
    testCases: [
      { input: "4", expected: "2",  visible: true  },
      { input: "1", expected: "1",  visible: true  },
      { input: "5", expected: "10", visible: false },
      { input: "6", expected: "4",  visible: false },
      { input: "8", expected: "92", visible: false },
    ],
    starterCode: {
      python: `import sys\nn=int(sys.stdin.read())\n# Your solution here — backtracking\ncount=0\ncols,d1,d2=set(),set(),set()\ndef bt(row):\n    global count\n    if row==n: count+=1; return\n    for c in range(n):\n        if c in cols or row-c in d1 or row+c in d2: continue\n        cols.add(c);d1.add(row-c);d2.add(row+c)\n        bt(row+1)\n        cols.remove(c);d1.remove(row-c);d2.remove(row+c)\nbt(0)\nprint(count)\n`,
      javascript: `const n=parseInt(require('fs').readFileSync('/dev/stdin','utf8').trim());\n// Your solution here\nlet count=0;\nconst cols=new Set(),d1=new Set(),d2=new Set();\nfunction bt(row){\n    if(row===n){count++;return;}\n    for(let c=0;c<n;c++){\n        if(cols.has(c)||d1.has(row-c)||d2.has(row+c)) continue;\n        cols.add(c);d1.add(row-c);d2.add(row+c);\n        bt(row+1);\n        cols.delete(c);d1.delete(row-c);d2.delete(row+c);\n    }\n}\nbt(0);\nconsole.log(count);\n`,
      cpp: `#include<iostream>\n#include<unordered_set>\nusing namespace std;\nint n,cnt=0;\nunordered_set<int> cols,d1,d2;\nvoid bt(int row){\n    if(row==n){cnt++;return;}\n    for(int c=0;c<n;c++){\n        if(cols.count(c)||d1.count(row-c)||d2.count(row+c)) continue;\n        cols.insert(c);d1.insert(row-c);d2.insert(row+c);\n        bt(row+1);\n        cols.erase(c);d1.erase(row-c);d2.erase(row+c);\n    }\n}\nint main(){\n    cin>>n;\n    // Your solution here\n    bt(0); cout<<cnt<<endl;\n}\n`,
      java: `import java.util.*;\npublic class Solution{\n    static int n,cnt=0;\n    static Set<Integer> cols=new HashSet<>(),d1=new HashSet<>(),d2=new HashSet<>();\n    static void bt(int row){\n        if(row==n){cnt++;return;}\n        for(int c=0;c<n;c++){\n            if(cols.contains(c)||d1.contains(row-c)||d2.contains(row+c)) continue;\n            cols.add(c);d1.add(row-c);d2.add(row+c);\n            bt(row+1);\n            cols.remove(c);d1.remove(row-c);d2.remove(row+c);\n        }\n    }\n    public static void main(String[] args){\n        n=new Scanner(System.in).nextInt();\n        // Your solution here\n        bt(0); System.out.println(cnt);\n    }\n}\n`,
    },
  },
];

module.exports = { problems };

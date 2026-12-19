// Input declarations and output statements for each lesson's runnable example.
import { parse } from "./course.js";
export function programs(raw) {
  let lessons = parse(raw);
  const a = "vector<int> a={4,2,3,1};",
    out = 'for(int x:a) cout<<x<<" ";';
  const graph = "int n=4,s=0; vector<vector<int>> g={{1,2},{3},{3},{}};";
  const dist = 'for(auto x:d) cout<<x<<" ";';
  const test = [
    ["vector<int> a={42,18,73,60};", "cout<<best;", "73"],
    ["int n=16,steps=0;", "cout<<steps;", "4"],
    [null, "cout<<fact(4);", "24"],
    ["", "cout<<k;", "3"],
    ["", "cout<<value;", "9"],
    [null, 'cout<<palindrome("radar");', "1"],
    [
      null,
      'Node c{3,nullptr},b{2,&c},a{1,&b}; for(Node* p=reverseList(&a);p;p=p->next) cout<<p->val<<" ";',
      "3 2 1",
    ],
    ["", "cout<<s.top();", "8"],
    ["", "cout<<q.front();", "B"],
    ["vector<int> a={2,7,2,2};", "cout<<freq[2];", "3"],
    [null, "cout<<scan({7,3,9,1},9);", "2"],
    [null, "cout<<binarySearch({3,7,12,18,24,31,42,56,68},42);", "6"],
    ["vector<int> a={1,3,3,3,8}; int x=3;", "cout<<countX;", "3"],
    ["vector<int> a={10,20,30}; int k=2;", "cout<<l;", "30"],
    [a, out, "1 2 3 4"],
    [a, out, "1 2 3 4"],
    [a, out, "1 2 3 4"],
    [null, a + " ms(a,0,a.size()); " + out, "1 2 3 4"],
    [null, a + " qs(a,0,int(a.size())-1); " + out, "1 2 3 4"],
    ["vector<int> a={2,0,2,1}; int k=3;", out, "0 1 2 2"],
    [
      "vector<int> a={1,3,6,8}; int target=11;",
      'if(l<r) cout<<a[l]<<" "<<a[r];',
      "3 8",
    ],
    ["vector<int> a={2,5,1,8}; int k=2;", "cout<<best;", "9"],
    ["vector<int> a={3,2,7,1}; int n=a.size(),l=1,r=2;", "cout<<sum;", "9"],
    ["vector<int> a={-3,4,-1,5};", "cout<<best;", "8"],
    [
      "vector<int> a={4,2,3,6}; int n=a.size();",
      'for(int x:ans) cout<<x<<" ";',
      "6 3 6 -1",
    ],
    [null, "Tree b{2},c{3},a{1,&b,&c}; inorder(&a);", "2 1 3"],
    [
      null,
      "Tree c{6},b{3,nullptr,&c},a{8,&b}; if(auto p=findKey(&a,6)) cout<<p->x;",
      "6",
    ],
    ["", "cout<<largest;", "9"],
    [
      null,
      'Trie t; t.add("cat"); t.add("car"); cout<<t.next[2]->next[0]->end;',
      "0",
    ],
    [
      "int n=3; vector<pair<int,int>> edges={{0,1},{1,2}};",
      "cout<<g[1].size();",
      "2",
    ],
    [graph, dist, "0 1 1 2"],
    [graph, "cout<<count(seen.begin(),seen.end(),true);", "4"],
    [graph, 'for(int x:order) cout<<x<<" ";', "0 1 2 3"],
    [
      "int n=3,s=0; vector<vector<pair<int,int>>> g={{{1,2},{2,7}},{{2,3}},{}};",
      dist,
      "0 2 5",
    ],
    [
      "int n=3,s=0; vector<tuple<int,int,int>> edges={{1,2,-3},{0,1,5},{0,2,8}};",
      dist,
      "0 5 2",
    ],
    [
      "int n=3,INF=1000000; vector<vector<int>> d={{0,2,9},{INF,0,4},{INF,INF,0}};",
      "cout<<d[0][2];",
      "6",
    ],
    [
      null,
      "DSU d(4); d.join(0,1); d.join(2,3); d.join(1,2); cout<<(d.root(0)==d.root(3));",
      "1",
    ],
    [
      "int n=4; vector<tuple<int,int,int>> edges={{1,0,1},{2,1,2},{3,0,2},{4,2,3}};",
      "cout<<cost;",
      "7",
    ],
    ["vector<pair<int,int>> events={{3,1},{6,2},{5,3}};", "cout<<ans;", "2"],
    [
      "double cap=50; vector<pair<double,double>> items={{6,10},{5,20},{4,30}};",
      "cout<<profit;",
      "240",
    ],
    ["vector<int> freq={2,3,7};", "cout<<bits;", "17"],
    ["int n=5;", "cout<<f[n];", "5"],
    ["int S=6; vector<int> coins={1,3,4};", "cout<<ans;", "2"],
    [
      "int W=5; vector<pair<int,int>> items={{2,3},{3,4}};",
      "cout<<dp[W];",
      "7",
    ],
    [
      'string a="ABC",b="AC"; int n=a.size(),m=b.size();',
      "cout<<d[n][m];",
      "2",
    ],
    ["vector<int> a={3,1,5,2,4};", "cout<<tails.size();", "3"],
    ["int n=2;", "cout<<countSets;", "4"],
    ["int n=6;", "for(int i=1;i<=n;++i) add(i,i); cout<<sum(6);", "21"],
    ["vector<int> a={2,4,1,6}; int n=a.size();", "cout<<query(1,4);", "11"],
    [
      'string p="ABAB",s="ABABAB"; int m=p.size(),n=s.size();',
      'for(int x:hits) cout<<x<<" ";',
      "0 2",
    ],
  ];
  return lessons.map((l, i) => {
    let [input, output, expected] = test[i];
    let outside = input === null ? l.cpp : i === 37 ? lessons[36].cpp : "";
    let inside = [input, input !== null ? l.cpp : "", output]
      .filter(Boolean)
      .join("\n")
      .replace(/^/gm, "  ");
    return {
      ...l,
      expected,
      cpp:
        "#include <bits/stdc++.h>\nusing namespace std;\n\n" +
        outside +
        "\nint main() {\n" +
        inside +
        "\n  return 0;\n}",
    };
  });
}

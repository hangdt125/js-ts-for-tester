git init
git add . --> Lỗi 1: Dùng git add . khi chưa có .gitignore
git commit -m "update" --> Lỗi 3: Commit message update, fix -> Không biết đã change gì
git remote add origin https://<ten-ban>:<TOKEN_CUA_BAN>@github.com/<ten-ban>/js-ts-for-tester.git -> Lỗi 5: Token nằm trong cấu hình repo và lịch sử lệnh, dễ lộ
git push -u origin master -> Lỗi 4: Dùng master khi repo là main
git push --force --> Lỗi 2: git push --force lên main gây mất commit của người khác
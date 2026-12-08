on run argv
  set targetMatch to item 1 of argv
  set jsPath to item 2 of argv
  set jsCode to read POSIX file jsPath as «class utf8»
  tell application "Dia"
    repeat with w in windows
      repeat with t in tabs of w
        try
          set currentURL to URL of t
          if currentURL contains targetMatch then
            if (count of argv) > 2 then
              if item 3 of argv is "focus" then focus t
            end if
            return execute t javascript jsCode
          end if
        end try
      end repeat
    end repeat
  end tell
  error "Target tab not found or JavaScript execution failed: " & targetMatch
end run

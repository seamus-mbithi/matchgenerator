
    
        document.addEventListener('DOMContentLoaded', function() {
            // Update copyright year automatically
            const copyrightElement = document.getElementById('copyright');
            const currentYear = new Date().getFullYear();
            copyrightElement.textContent = `© ${currentYear}`;
            
            // Format date to show as "24th August 2025"
            function formatDate(dateString) {
                const date = new Date(dateString);
                const day = date.getDate();
                const month = date.toLocaleString('default', { month: 'long' });
                const year = date.getFullYear();
                
                // Add ordinal suffix
                const suffix = (day) => {
                    if (day > 3 && day < 21) return 'th';
                    switch (day % 10) {
                        case 1: return "st";
                        case 2: return "nd";
                        case 3: return "rd";
                        default: return "th";
                    }
                };
                
                return `${day}${suffix(day)} ${month} ${year}`;
            }
            
            // Format time to show as "1500 HRS (3:00 PM)"
            function formatTime(timeString) {
                const [hours, minutes] = timeString.split(':');
                const hr = parseInt(hours);
                const min = parseInt(minutes);
                
                const period = hr >= 12 ? 'PM' : 'AM';
                const twelveHr = hr % 12 || 12;
                
                return `${hours}${minutes} HRS (${twelveHr}:${min.toString().padStart(2, '0')} ${period})`;
            }
            
            // Update card with form values
            function updateCard() {
                const team1 = document.getElementById('team1').value;
                const team2 = document.getElementById('team2').value;
                const venue = document.getElementById('venue').value;
                const date = document.getElementById('date').value;
                const time = document.getElementById('time').value;
                const competition = document.getElementById('competition').value;
                
                // Update team names
                document.getElementById('team1-name').textContent = team1;
                document.getElementById('team2-name').textContent = team2;
                
                // Update team logo initials
                document.getElementById('team1-logo').textContent = team1;
                document.getElementById('team2-logo').textContent = team2;
                
                // Update venue
                document.getElementById('venue-text').textContent = venue;
                
                // Update time
                document.getElementById('time-text').textContent = formatTime(time);
                
                // Update date
                document.getElementById('date-text').textContent = formatDate(date);
                
                // Update competition
                document.getElementById('competition-text').textContent = competition;
                
                // Update hashtags
                document.getElementById('hashtag1').textContent = '#' + team1.replace(/\s+/g, '');
                document.getElementById('hashtag2').textContent = '#' + team2.replace(/\s+/g, '');
                
                // Hide the editor panel
                document.getElementById('editor-panel').style.display = 'none';
                
                // Show the preview panel
                document.getElementById('preview-panel').style.display = 'block';
                
                // Scroll to the preview
                document.getElementById('preview-panel').scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }
            
            // Function to show editor panel again
            function showEditor() {
                // Show the editor panel
                document.getElementById('editor-panel').style.display = 'grid';
                
                // Hide the preview panel
                document.getElementById('preview-panel').style.display = 'none';
                
                // Scroll to the editor
                document.getElementById('editor-panel').scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }
            
            // Set up event listeners
            document.getElementById('generate-btn').addEventListener('click', updateCard);
            
            document.getElementById('edit-btn').addEventListener('click', showEditor);
            
            document.getElementById('download-btn').addEventListener('click', function() {
                html2canvas(document.getElementById('card-to-download')).then(function(canvas) {
                    const link = document.createElement('a');
                    link.download = 'match-card.png';
                    link.href = canvas.toDataURL('image/png');
                    link.click();
                });
            });
        });
   
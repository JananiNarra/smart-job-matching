import fs from "fs/promises";
import mammoth from "mammoth";
import pdfExtract from "pdf-extraction";

export async function extractTextFromFile(filePath) { 
    const buffer = await fs.readFile(filePath);
    const ext = filePath.split(".").pop().toLowerCase();

    let text = "";
    if (ext === "pdf") {
        try {
            const data = await pdfExtract(buffer);
            text = data.text || data;
        } catch (err) {
            console.log("PDF parsing failed:", err.message);
            // Fallback to basic buffer reading
            text = buffer.toString('utf-8', 0, Math.min(buffer.length, 5000));
            text = text.replace(/[^\x20-\x7E\n\r\t]/g, ' ').trim();
        }
    } else if (ext === "docx" || ext === "doc") {
        const result = await mammoth.extractRawText({ buffer });
        text = result.value;
    } else if (ext === "txt") {
        text = buffer.toString("utf-8");
    } else {
        throw new Error("Unsupported file format");
    }

    return text;
}

/**
 * Parse extracted text into candidate fields
 */



/**
 * Parse extracted text into candidate fields
 */
export function parseResumeText(text) {
  // More flexible name extraction - avoid duplicates
  let nameMatch = text.match(/(?:Name[:\s]+)([A-Za-z\s]{2,40})/i);
  if (!nameMatch) {
    // Try to get first line that looks like a name
    const lines = text.split('\n').filter(line => line.trim());
    const firstLine = lines[0]?.trim();
    if (firstLine && /^[A-Z][a-z]+(\s+[A-Z][a-z]+)+$/.test(firstLine) && firstLine.length < 40) {
      nameMatch = [null, firstLine];
    }
  }
  
  // Email extraction
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/);
  
  // Phone extraction
  const phoneMatch = text.match(/(?:phone|mobile|tel|contact)[:\s]*(\+?\d{1,3}[-.\s]?\d{3,4}[-.\s]?\d{3,4}[-.\s]?\d{3,4})/i) ||
                    text.match(/(\+?\d{1,3}[-.\s]?\d{10}|\d{10})/);

  // Enhanced skills extraction - multiple patterns
  let skills = [];
  const skillsPatterns = [
    /(?:skills?|technical\s+skills?|technologies?|programming\s+languages?)[:\s]*([\s\S]*?)(?:\n\s*\n|education|experience|projects?|certifications?|$)/i,
    /(?:core\s+competencies|expertise)[:\s]*([\s\S]*?)(?:\n\s*\n|education|experience|$)/i,
    /(?:languages?\s+and\s+tools?|tools?\s+and\s+technologies?)[:\s]*([\s\S]*?)(?:\n\s*\n|education|experience|$)/i
  ];
  
  for (const pattern of skillsPatterns) {
    const skillsSection = text.match(pattern);
    if (skillsSection) {
      skills = skillsSection[1]
        .split(/[,\n\|•·\-\*\t]/)
        .map(s => s.trim())
        .filter(s => s && s.length > 1 && s.length < 30 && !/^\d+$/.test(s))
        .slice(0, 15);
      if (skills.length > 0) break;
    }
  }

  // Enhanced education extraction - multiple patterns
  let education = [];
  const educationPatterns = [
    /(?:education|academic\s+background|qualifications?|academic\s+qualifications?)[:\s]*([\s\S]*?)(?:\n\s*\n|experience|skills?|projects?|work|$)/i,
    /(?:degree|university|college|school)[:\s]*([\s\S]*?)(?:\n\s*\n|experience|skills?|$)/i,
    /(?:bachelor|master|phd|b\.?tech|m\.?tech|b\.?sc|m\.?sc|diploma)[:\s\w\s]*([\s\S]*?)(?:\n\s*\n|experience|skills?|$)/i
  ];
  
  for (const pattern of educationPatterns) {
    const educationSection = text.match(pattern);
    if (educationSection) {
      education = educationSection[1]
        .split(/\n/)
        .map(e => e.trim())
        .filter(e => e && e.length > 3 && e.length < 200)
        .slice(0, 5);
      if (education.length > 0) break;
    }
  }

  // Experience extraction
  const experienceSection = text.match(/(?:experience|work\s+experience|employment|career\s+history|professional\s+experience)[:\s]*([\s\S]*?)(?:\n\s*\n|education|skills?|projects?|$)/i);
  let experience = "";
  if (experienceSection) {
    experience = experienceSection[1].trim().slice(0, 1000);
  }

  // Location extraction - only if clearly available and not skills
  let location = "";
  const locationPatterns = [
    /(?:address|location|city|residence)[:\s]*([A-Za-z\s,]+)/i,
    /(?:based\s+in|living\s+in)[:\s]*([A-Za-z\s,]+)/i
  ];
  
  // Common skills that should not be considered location
  const skillKeywords = ['javascript', 'python', 'java', 'react', 'node', 'html', 'css', 'sql', 'mongodb', 'express', 'angular', 'vue', 'php', 'c++', 'c#', 'ruby', 'go', 'rust', 'kotlin', 'swift', 'flutter', 'docker', 'kubernetes', 'aws', 'azure', 'git', 'linux', 'windows', 'android', 'ios', 'machine', 'learning', 'ai', 'data', 'analysis', 'programming', 'development', 'coding', 'software', 'web', 'mobile', 'frontend', 'backend', 'fullstack', 'database', 'api', 'framework', 'library'];
  
  for (const pattern of locationPatterns) {
    const locationMatch = text.match(pattern);
    if (locationMatch) {
      const potentialLocation = locationMatch[1].trim().toLowerCase();
      
      // Check if it's not a skill
      const isSkill = skillKeywords.some(skill => potentialLocation.includes(skill));
      
      // Check if it looks like a real location (has common location words)
      const locationWords = ['city', 'state', 'country', 'street', 'avenue', 'road', 'india', 'usa', 'uk', 'canada', 'australia'];
      const hasLocationWords = locationWords.some(word => potentialLocation.includes(word));
      
      // Check if it's a proper city/state format
      const isCityStateFormat = /^[a-z\s]+,\s*[a-z\s]+$/i.test(potentialLocation);
      
      if (!isSkill && (hasLocationWords || isCityStateFormat) && potentialLocation.length > 3 && potentialLocation.length < 50) {
        location = locationMatch[1].trim();
        break;
      }
    }
  }

  return {
    name: nameMatch ? nameMatch[1].trim() : "",
    email: emailMatch ? emailMatch[0] : "",
    phone: phoneMatch ? (phoneMatch[1] || phoneMatch[0]) : "",
    location: location,
    skills: skills,
    education: education,
    experience: experience
  };
}
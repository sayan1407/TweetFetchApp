import { useEffect, useState } from 'react'
import './App.css'
import {useLazyGetTweetsQuery} from './Api/tweetApi'
import type { TweetData } from './interface/tweetData'
import Spinner from './components/spinner'
import ErrorComponent from './components/error'

function App() {
  const [username, setUsername] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [getTweets, {isFetching}] = useLazyGetTweetsQuery()
  const [tweets, setTweets] = useState<TweetData[] | null>(null)
  const [isDisabled, setIsDisabled] = useState(true)
  const [isDisabledClear, setIsDisabledClear] = useState(true)
  const [error, setError] = useState<string[]>([])
  const [apiError, setApiError] = useState<string>('')

  function isValidDate(dateStr : string): boolean {
  console.log(dateStr)
  const regex = /^\d{4}-\d{2}-\d{2}$/;

  if (!regex.test(dateStr)) {
    return false;
  }

  const [year, month, day] = dateStr.split("-").map(Number);

  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

  

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    if (!username || !startDate || !endDate) {
      setError(['Please fill in all required fields before searching.'])
      return
    }

    setError([])
    const response = await getTweets({ userName: username, startDate, endDate }, true)
    console.log(response)
    if ('error' in response && response.error) {
      setApiError('Unable to fetch tweets. Please try again.')
      //setTweets([])
      return
    }

    setTweets(response.data?.data ?? [])
  }

  // useEffect(() => {
  //   if (submitted) {
  //     getUserId({ userName: username })
  //   }
  //   console.log(result)
  // }, [submitted])

  useEffect(() => {
    if(error.length > 0){
      setIsDisabled(true)
      setIsDisabledClear(true)
    }
    else{
      setIsDisabled(false)
      setIsDisabledClear(false)
    }
  }, [error])

  useEffect(() => {
    (username && startDate && endDate) ? setIsDisabled(false) : setIsDisabled(true);
    (username || startDate || endDate) ? setIsDisabledClear(false) : setIsDisabledClear(true);
    
    
  }, [username, startDate, endDate])

  useEffect(() => {
    if (startDate && endDate) {
      if (!isValidDate(startDate) || !isValidDate(endDate)) {
        setError([
          "Invalid date format. Please use DD-MM-YYYY.",
        ]);
      } else if (new Date(startDate) > new Date(endDate)) {
        setError(["Start date cannot be after end date."]);
      } else if (new Date(endDate) > new Date()) {
        setError(["End date cannot be in the future."]);
      } else if (new Date(startDate) > new Date()) {
        setError(["Start date cannot be in the future."]);
      } else if (
        new Date(startDate).getFullYear() < 2006 ||
        new Date(endDate).getFullYear() < 2006
      ) {
        setError(["Twitter was launched in 2006. Please enter a date from 2006 onwards.",
        ]);
      } else {
        setError([]);
      }
    }
    
    

  }, [startDate, endDate])

  



  const handleReset = () => {
    setUsername('')
    setStartDate('')
    setEndDate('')
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>Tweet Fetch</h1>
        <p className="subtitle">Search tweets by username and date range</p>
        <p className="subtitle">Please note: latest 5 tweets will be fetched based on the specified date range. Make sure to choose specific date ranges</p>
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        {error.length > 0 && (
          <div className="form-error-list">
            {error.map((message, index) => (
              <span key={index} className="form-error">
                {message}
              </span>
            ))}
          </div>
        )}
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Enter Twitter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input
              type="date"
              id="startDate"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input
              type="date"
              id="endDate"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="button-group">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isDisabled}
          >
            Search Tweets
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
            disabled={isDisabledClear}
          >
            Clear
          </button>
        </div>
      </form>

      {isFetching ? (
        <Spinner />
      ) : 
        apiError ? (
          <ErrorComponent message={apiError} />
        ) : (
          <>
            {tweets && (
              <div className="results-section">
                <div className="results-header">
                  <h2>Search Results</h2>
                  <p className="results-info">
                    Showing tweets from <strong>@{username}</strong> between{" "}
                    {startDate} and {endDate}
                  </p>
                </div>

              <div className="tweets-container">
                {tweets &&
                  tweets.map((tweet) => (
                    <div className="tweet-card" key={tweet.id}>
                      <div className="tweet-placeholder">
                        <p>{tweet.text}</p>
                      </div>
                      <a
                        href={`https://x.com/${username}/status/${tweet.id}`}
                        className="btn btn-tweet"
                        target="_blank"
                      >
                        Go to Original Tweet
                      </a>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App
